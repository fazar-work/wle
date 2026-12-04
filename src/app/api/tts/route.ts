import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/db/repository';
import { checkAiRateLimit } from '@/lib/ai/rate-limit';
import {
  isGeminiTtsConfigured,
  setRuntimeGeminiKey,
  synthesizeCharacterSpeechWav,
} from '@/lib/ai/gemini-tts';

const TtsRequestSchema = z.object({
  action: z.enum(['synthesize', 'save_dev_key']).default('synthesize'),
  character: z.enum(['milo', 'nadia', 'bagas', 'claire', 'oliver']).optional(),
  text: z.string().trim().min(1).max(500).optional(),
  actingDirection: z.string().trim().max(260).optional(),
  geminiApiKey: z.string().trim().min(20).max(200).optional(),
});

export async function GET() {
  return NextResponse.json({
    configured: isGeminiTtsConfigured(),
    isDev: process.env.NODE_ENV !== 'production',
  });
}

export async function POST(request: Request) {
  try {
    const identity = await getAuthenticatedUser();
    if (!identity) {
      return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = TtsRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Permintaan TTS tidak valid.' },
        { status: 400 }
      );
    }

    if (parsed.data.action === 'save_dev_key') {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { error: 'Gunakan environment variable di produksi.' },
          { status: 403 }
        );
      }
      if (!parsed.data.geminiApiKey) {
        return NextResponse.json({ error: 'API Key wajib diisi.' }, { status: 400 });
      }

      const cleanKey = parsed.data.geminiApiKey.trim();
      setRuntimeGeminiKey(cleanKey);

      const envPath = path.join(process.cwd(), '.env.local');
      let existingContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
      if (/^GEMINI_API_KEY=/m.test(existingContent)) {
        existingContent = existingContent.replace(
          /^GEMINI_API_KEY=.*$/m,
          `GEMINI_API_KEY=${cleanKey}`
        );
      } else {
        existingContent = `${existingContent.trim()}\nGEMINI_API_KEY=${cleanKey}\n`.trimStart();
      }
      fs.writeFileSync(envPath, existingContent, 'utf8');

      return NextResponse.json({ ok: true, configured: true });
    }

    if (!parsed.data.character || !parsed.data.text) {
      return NextResponse.json(
        { error: 'Karakter dan teks dialog wajib diisi.' },
        { status: 400 }
      );
    }

    if (!isGeminiTtsConfigured()) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY belum terpasang.', fallback: true },
        { status: 503 }
      );
    }

    const rl = checkAiRateLimit(`tts:${identity.id}`, 80, 5 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: `Tunggu ${rl.retryAfterSeconds} detik.` },
        { status: 429 }
      );
    }

    const wavBuffer = await synthesizeCharacterSpeechWav({
      character: parsed.data.character,
      text: parsed.data.text,
      actingDirection: parsed.data.actingDirection,
    });

    return new Response(new Uint8Array(wavBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Gagal membuat suara Gemini TTS.',
        fallback: true,
      },
      { status: 500 }
    );
  }
}
