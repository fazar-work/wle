import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { AuthForm } from '@/components/auth/AuthForm';
import { CoachBubble, WleLogoMark } from '@/components/ui/CoachMascot';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default async function MasukPage() {
  const identity = await getAuthenticatedUser();
  if (identity) {
    await getOrCreateProfile(identity);
    redirect('/basic-english');
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FF]">
      <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <WleLogoMark size="sm" className="group-hover:scale-105 transition-transform" />
          <div className="leading-tight">
            <span className="flex items-center gap-1 text-lg font-black tracking-tight text-slate-900">
              <span>WLE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-slate-500">
              We Learn English
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Home</span>
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 px-4 py-6">
        <CoachBubble mood="happy" title="Welcome to WLE — We Learn English">
          Sign in to jump straight into <strong>Basic English (64 Chapters)</strong> or{' '}
          <strong>English Grammar in Use (145 Units)</strong> at your own pace.
        </CoachBubble>

        <AuthForm supabaseEnabled={isSupabaseConfigured()} />
      </main>
    </div>
  );
}
