import 'server-only';
import { isGeminiTtsConfigured } from './gemini-tts';

/** Apakah suara HD Gemini Studio aktif (jika tidak, pakai suara bawaan browser). */
export function isHdVoiceConfigured(): boolean {
  return isGeminiTtsConfigured();
}
