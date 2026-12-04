import 'server-only';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { VideoCharacterId } from '@/types/domain';

let runtimeGeminiKeyOverride: string | null = null;

export function setRuntimeGeminiKey(key: string) {
  runtimeGeminiKeyOverride = key.trim();
}

function readKeyFromEnvLocalFile(): string | null {
  try {
    const envPath = path.join(process.cwd(), '.env.local');
    if (!fs.existsSync(envPath)) return null;
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^GEMINI_API_KEY=(.+)$/m);
    return match ? match[1].trim() : null;
  } catch {
    return null;
  }
}

export function getGeminiApiKey(): string | null {
  const raw = (
    runtimeGeminiKeyOverride ||
    process.env.GEMINI_API_KEY ||
    readKeyFromEnvLocalFile() ||
    ''
  ).trim();
  if (!raw || raw.includes('isi-gemini-api-key')) return null;
  return raw.length >= 20 ? raw : null;
}

export function isGeminiTtsConfigured(): boolean {
  return getGeminiApiKey() !== null;
}

/**
 * Pemetaan 5 Karakter Studio icantooth ke 5 Suara Prebuilt Gemini TTS.
 * Catatan penting: Pada seri model gemini-3.8-flash-lite-tts & gemini-3.8-flash-tts,
 * teks di dalam parts[0].text dibacakan secara langsung (verbatim), sehingga kita
 * HANYA mengirim teks dialog murni tanpa awalan instruksi agar prompt tidak ikut terbaca!
 */
export const GEMINI_CHARACTER_VOICES: Record<VideoCharacterId, string> = {
  milo: 'Orus',
  nadia: 'Aoede',
  bagas: 'Puck',
  claire: 'Leda',
  oliver: 'Charon',
};

const FAST_TTS_MODELS = [
  'gemini-3.8-flash-lite-tts',
  'gemini-3.8-flash-tts',
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
];

const TTS_CACHE_DIR = path.join(process.cwd(), '.data', 'tts-cache');
const MAX_TTS_CACHE_FILES = 150;
const inflightRequests = new Map<string, Promise<Buffer>>();

function pruneTtsCacheDir() {
  try {
    if (!fs.existsSync(TTS_CACHE_DIR)) return;
    const files = fs
      .readdirSync(TTS_CACHE_DIR)
      .filter((f) => f.endsWith('.wav'))
      .map((f) => {
        const full = path.join(TTS_CACHE_DIR, f);
        return { full, mtimeMs: fs.statSync(full).mtimeMs };
      });
    if (files.length <= MAX_TTS_CACHE_FILES) return;
    files.sort((a, b) => a.mtimeMs - b.mtimeMs);
    const toRemove = files.slice(0, files.length - MAX_TTS_CACHE_FILES);
    for (const item of toRemove) {
      fs.unlinkSync(item.full);
    }
  } catch {
    // Abaikan jika gagal merapikan cache
  }
}

function wrapPcm24kMonoToWav(pcmBuffer: Buffer, sampleRate = 24000): Buffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;

  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

function parseSampleRateFromMime(mimeType?: string): number {
  if (!mimeType) return 24000;
  const match = mimeType.match(/rate=(\d+)/i);
  return match ? Number(match[1]) || 24000 : 24000;
}

export async function synthesizeCharacterSpeechWav(params: {
  character: VideoCharacterId;
  text: string;
  actingDirection?: string;
}): Promise<Buffer> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi.');
  }

  const voiceName = GEMINI_CHARACTER_VOICES[params.character] ?? GEMINI_CHARACTER_VOICES.milo;
  const cleanText = params.text.replace(/\*\*\*|\*\*|\*|`/g, '').trim();

  const cacheHash = crypto
    .createHash('sha256')
    .update(`v4-pure-dialog|${voiceName}|${cleanText}`)
    .digest('hex')
    .slice(0, 32);

  if (!fs.existsSync(TTS_CACHE_DIR)) {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
  }

  const cachedFile = path.join(TTS_CACHE_DIR, `${cacheHash}.wav`);
  if (fs.existsSync(cachedFile)) {
    return fs.readFileSync(cachedFile);
  }

  const existingInflight = inflightRequests.get(cacheHash);
  if (existingInflight) {
    return existingInflight;
  }

  const job = (async () => {
    const preferredModel = process.env.GEMINI_TTS_MODEL?.trim();
    const candidateModels = Array.from(
      new Set([preferredModel, ...FAST_TTS_MODELS].filter((m): m is string => Boolean(m)))
    );

    let lastError = 'Gagal membuat audio Gemini TTS.';

    for (const modelName of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            // Kirim MURNI teks dialog saja agar tidak ada kata instruksi yang ikut dibacakan!
            contents: [{ parts: [{ text: cleanText }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName,
                  },
                },
              },
            },
          }),
        });

        if (!res.ok) {
          const errBody = await res.text().catch(() => '');
          lastError = `${modelName} HTTP ${res.status}: ${errBody.slice(0, 140)}`;
          continue;
        }

        const json = (await res.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{
                inlineData?: { mimeType?: string; data?: string };
              }>;
            };
          }>;
        };

        const inlinePart = json.candidates?.[0]?.content?.parts?.find(
          (p) => p.inlineData?.data
        )?.inlineData;

        if (!inlinePart?.data) {
          continue;
        }

        const rawBytes = Buffer.from(inlinePart.data, 'base64');
        const mime = inlinePart.mimeType ?? 'audio/L16;rate=24000';
        const wavBuffer = mime.includes('wav')
          ? rawBytes
          : wrapPcm24kMonoToWav(rawBytes, parseSampleRateFromMime(mime));

        try {
          fs.writeFileSync(cachedFile, wavBuffer);
          pruneTtsCacheDir();
        } catch {
          // Abaikan jika direktori hanya-baca
        }

        return wavBuffer;
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      }
    }

    throw new Error(lastError);
  })();

  inflightRequests.set(cacheHash, job);
  try {
    return await job;
  } finally {
    inflightRequests.delete(cacheHash);
  }
}
