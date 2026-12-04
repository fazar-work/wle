import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      await supabase.auth.exchangeCodeForSession(code);
    }
  }

  const identity = await getAuthenticatedUser();
  if (!identity) {
    return NextResponse.redirect(`${origin}/masuk?error=oauth_gagal`);
  }

  await getOrCreateProfile(identity);
  return NextResponse.redirect(`${origin}/basic-english`);
}
