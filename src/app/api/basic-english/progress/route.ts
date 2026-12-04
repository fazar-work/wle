import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  getAuthenticatedUser,
  saveBasicEnglishChapterProgress,
} from '@/lib/db/repository';

const SaveBasicProgressSchema = z.object({
  chapterNumber: z.number().int().min(1).max(64),
  masteredVocab: z.number().int().min(0).max(50).default(12),
  isExtraDrill: z.boolean().default(false),
  durationMinutes: z.number().int().min(1).max(120).default(10),
  missedItems: z
    .array(
      z.object({
        prompt: z.string().trim().min(1).max(300),
        correctAnswer: z.string().trim().min(1).max(200),
        explanation: z.string().trim().min(1).max(400),
      })
    )
    .max(8)
    .default([]),
});

export async function POST(request: Request) {
  try {
    const identity = await getAuthenticatedUser();
    if (!identity) {
      return NextResponse.json({ error: 'Silakan masuk terlebih dahulu.' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = SaveBasicProgressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Data progres tidak valid.' },
        { status: 400 }
      );
    }

    const updatedProfile = await saveBasicEnglishChapterProgress(identity, parsed.data);

    return NextResponse.json({
      ok: true,
      chapterProgress:
        updatedProfile.basic_english_progress?.[String(parsed.data.chapterNumber)] ?? null,
      streakDays: updatedProfile.streak_days,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Gagal menyimpan progres Basic English.',
      },
      { status: 500 }
    );
  }
}
