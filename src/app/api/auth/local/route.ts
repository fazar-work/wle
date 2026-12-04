import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { LocalAuthSchema } from '@/lib/validation/schemas';
import { LOCAL_AUTH_COOKIE, readLocalDb, writeLocalDb } from '@/lib/db/local-store';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getOrCreateProfile } from '@/lib/db/repository';

function hashPassword(raw: string): string {
  return crypto.createHash('sha256').update(`icantooth:${raw}`).digest('hex');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = LocalAuthSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input autentikasi tidak valid.' },
        { status: 400 }
      );
    }

    const { mode, email, password, full_name } = parsed.data;
    const db = readLocalDb();
    let userId = '';
    let userEmail = '';
    let userName = '';

    if (mode === 'quick_demo') {
      const demoEmail = 'murid@icantooth.local';
      let existing = db.users.find((u) => u.email === demoEmail);
      if (!existing) {
        existing = {
          id: crypto.randomUUID(),
          email: demoEmail,
          password_hash: hashPassword('demo12345'),
          full_name: full_name?.trim() || 'Murid icantooth',
          created_at: new Date().toISOString(),
        };
        db.users.push(existing);
        writeLocalDb(db);
      }
      userId = existing.id;
      userEmail = existing.email;
      userName = existing.full_name;
    } else if (mode === 'register') {
      if (!email || !password) {
        return NextResponse.json(
          { error: 'Email dan kata sandi wajib diisi untuk mendaftar.' },
          { status: 400 }
        );
      }
      const normalizedEmail = email.toLowerCase();
      if (db.users.some((u) => u.email === normalizedEmail)) {
        return NextResponse.json(
          { error: 'Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.' },
          { status: 409 }
        );
      }
      const created = {
        id: crypto.randomUUID(),
        email: normalizedEmail,
        password_hash: hashPassword(password),
        full_name: full_name?.trim() || normalizedEmail.split('@')[0],
        created_at: new Date().toISOString(),
      };
      db.users.push(created);
      writeLocalDb(db);
      userId = created.id;
      userEmail = created.email;
      userName = created.full_name;
    } else {
      if (!email || !password) {
        return NextResponse.json(
          { error: 'Email dan kata sandi wajib diisi.' },
          { status: 400 }
        );
      }
      const normalizedEmail = email.toLowerCase();
      const existing = db.users.find((u) => u.email === normalizedEmail);
      if (!existing || existing.password_hash !== hashPassword(password)) {
        return NextResponse.json(
          { error: 'Email atau kata sandi belum tepat.' },
          { status: 401 }
        );
      }
      userId = existing.id;
      userEmail = existing.email;
      userName = existing.full_name;
    }

    const cookieStore = await cookies();
    cookieStore.set(LOCAL_AUTH_COOKIE, userId, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });

    await getOrCreateProfile({
      id: userId,
      email: userEmail,
      full_name: userName,
      storageMode: 'local',
    });

    return NextResponse.json({ ok: true, nextPath: '/basic-english' });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal memproses sesi masuk.' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const cookieStore = await cookies();
  cookieStore.delete(LOCAL_AUTH_COOKIE);
  return NextResponse.json({ ok: true });
}
