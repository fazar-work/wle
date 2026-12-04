import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/db/repository';
import { getGrammarInUseUnitBundle } from '@/lib/curriculum/grammar-in-use/bundle';

const ExtraDrillSchema = z.object({
  unitNumber: z.number().int().min(1).max(145),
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

    const bundle = getGrammarInUseUnitBundle(
      parsed.data.unitNumber,
      parsed.data.roundSeed
    );

    return NextResponse.json({
      ok: true,
      roundSeed: parsed.data.roundSeed,
      situationalBuilders: bundle.situationalBuilders,
      sentenceFixes: bundle.sentenceFixes,
      nuanceGaps: bundle.nuanceGaps,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Gagal menyiapkan putaran latihan baru.',
      },
      { status: 500 }
    );
  }
}
