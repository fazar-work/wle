import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/db/repository';
import { getBasicEnglishChapterBundle } from '@/lib/curriculum/basic-english-curriculum';

const ExtraDrillSchema = z.object({
  chapterNumber: z.number().int().min(1).max(64),
  roundSeed: z.number().int().min(1).max(999),
});

export async function POST(request: Request) {
  try {
    const identity = await getAuthenticatedUser();
    if (!identity) {
      return NextResponse.json({ error: 'Silakan masuk terlebih dahulu.' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = ExtraDrillSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Permintaan latihan tambahan tidak valid.' },
        { status: 400 }
      );
    }

    const bundle = getBasicEnglishChapterBundle(
      parsed.data.chapterNumber,
      parsed.data.roundSeed
    );

    return NextResponse.json({
      ok: true,
      roundSeed: parsed.data.roundSeed,
      sentenceBuilders: bundle.sentenceBuilders.slice(0, 6),
      speedDrills: bundle.speedDrills.slice(0, 15),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Gagal menyiapkan soal latihan baru.',
      },
      { status: 500 }
    );
  }
}
