import { NextResponse } from 'next/server';
import {
  getAuthenticatedUser,
  getOrCreateProfile,
  updateProfileSettings,
} from '@/lib/db/repository';
import { UpdateProfileSchema } from '@/lib/validation/schemas';

export async function GET() {
  const identity = await getAuthenticatedUser();
  if (!identity) {
    return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  }
  const profile = await getOrCreateProfile(identity);
  return NextResponse.json({ profile });
}

export async function PATCH(request: Request) {
  try {
    const identity = await getAuthenticatedUser();
    if (!identity) {
      return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = UpdateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Data profil tidak valid.' },
        { status: 400 }
      );
    }

    const updated = await updateProfileSettings(identity, parsed.data);
    return NextResponse.json({ ok: true, profile: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal memperbarui profil.' },
      { status: 500 }
    );
  }
}
