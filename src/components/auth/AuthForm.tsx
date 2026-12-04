'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Lock, Mail, Rocket, User } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

interface AuthFormProps {
  supabaseEnabled: boolean;
}

export function AuthForm({ supabaseEnabled }: AuthFormProps) {
  const router = useRouter();
  const [tab, setTab] = useState<'register' | 'login'>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      if (supabaseEnabled) {
        const supabase = createSupabaseBrowserClient();
        if (!supabase) throw new Error('Supabase client is not ready.');

        if (tab === 'register') {
          const { data, error: signUpErr } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: { full_name: fullName.trim() || email.split('@')[0] },
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          });
          if (signUpErr) throw new Error(signUpErr.message);

          if (data.session) {
            router.push('/basic-english');
            router.refresh();
            return;
          }
          setInfo(
            'Account created! Please check your email and click the confirmation link.'
          );
          setLoading(false);
          return;
        } else {
          const { error: signInErr } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
          if (signInErr) throw new Error(signInErr.message);

          router.push('/basic-english');
          router.refresh();
          return;
        }
      }

      const res = await fetch('/api/auth/local', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: tab,
          email,
          password,
          full_name: fullName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not process account.');
      }

      router.push(data.nextPath || '/basic-english');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while signing in.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setError(null);
    if (!supabaseEnabled) {
      setError(
        'Google Sign-In requires NEXT_PUBLIC_SUPABASE_URL & KEY in .env.local. You can sign up with email above or use "1-Click Quick Start" below.'
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error('Supabase is not configured.');
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (oauthErr) throw new Error(oauthErr.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not connect to Google.');
      setLoading(false);
    }
  }

  async function handleQuickLocalStart() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/local', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quick_demo',
          full_name: fullName.trim() || 'WLE Learner',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start session.');
      router.push(data.nextPath || '/basic-english');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start session.');
      setLoading(false);
    }
  }

  return (
    <div className="card-elevated w-full max-w-md p-6 sm:p-8">
      <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 border border-slate-200/70">
        <button
          type="button"
          onClick={() => {
            setTab('register');
            setError(null);
          }}
          className={`rounded-lg py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
            tab === 'register'
              ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
              : 'text-slate-500 hover:text-blue-700'
          }`}
        >
          Sign Up
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('login');
            setError(null);
          }}
          className={`rounded-lg py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
            tab === 'login'
              ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
              : 'text-slate-500 hover:text-blue-700'
          }`}
        >
          Sign In
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {tab === 'register' && (
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-slate-700">
              Display Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-blue-500" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex / Dinda"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-extrabold text-slate-700">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-blue-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-extrabold text-slate-700">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-blue-500" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        {info && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs font-bold text-blue-800">
            {info}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold disabled:opacity-60 cursor-pointer"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{tab === 'register' ? 'Create Account & Start' : 'Sign In'}</span>
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          or faster
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="space-y-3">
        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleLogin}
          className="btn-fun-secondary flex w-full items-center justify-center gap-2.5 rounded-xl py-3 text-sm font-bold cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#2563EB"
              d="M21.35 11.1h-9.18v2.73h5.51c-.24 1.48-1.6 4.35-5.51 4.35-3.32 0-6.02-2.75-6.02-6.13s2.7-6.13 6.02-6.13c1.89 0 3.16.8 3.88 1.49l2.64-2.55C16.99 3.27 14.8 2.3 12.17 2.3 6.72 2.3 2.3 6.75 2.3 12.05s4.42 9.75 9.87 9.75c5.7 0 9.48-4.01 9.48-9.65 0-.65-.07-1.05-.3-1.05Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {!supabaseEnabled && (
          <button
            type="button"
            disabled={loading}
            onClick={handleQuickLocalStart}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 py-3 text-xs font-extrabold text-amber-800 hover:bg-amber-100/70 transition-colors cursor-pointer"
          >
            <Rocket className="h-4 w-4 text-amber-600" />
            <span>1-Click Quick Start (Instant Local Account)</span>
          </button>
        )}
      </div>
    </div>
  );
}
