'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookMarked,
  Flame,
  GraduationCap,
  LogOut,
  Sparkles,
  User,
} from 'lucide-react';
import { ReactNode } from 'react';
import { WleLogoMark } from '@/components/ui/CoachMascot';

interface AppShellProps {
  children: ReactNode;
  userName: string;
  streakDays: number;
  storageMode: 'supabase' | 'local';
  aiLive: boolean;
  completedChaptersCount?: number;
  completedGrammarUnitsCount?: number;
}

const NAV_ITEMS = [
  {
    href: '/basic-english',
    label: 'Basic English',
    shortLabel: 'Basic 64',
    icon: GraduationCap,
    badge: '64 Ch.',
  },
  {
    href: '/grammar-in-use',
    label: 'Grammar in Use',
    shortLabel: 'Grammar 145',
    icon: BookMarked,
    badge: '145 Units',
  },
  {
    href: '/profil',
    label: 'Profile',
    shortLabel: 'Profile',
    icon: User,
    badge: null,
  },
];

export function AppShell({
  children,
  userName,
  streakDays,
  storageMode,
  aiLive,
  completedChaptersCount = 0,
  completedGrammarUnitsCount = 0,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/local', { method: 'DELETE' });
    router.push('/masuk');
    router.refresh();
  }

  const basicPct = Math.min(100, Math.round((completedChaptersCount / 64) * 100));
  const giuPct = Math.min(100, Math.round((completedGrammarUnitsCount / 145) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FF]">
      {/* Clean Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/basic-english" className="flex items-center gap-3 group">
            <WleLogoMark
              size="sm"
              className="group-hover:scale-105 transition-transform"
            />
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

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              title="Consecutive study days"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-700"
            >
              <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>{streakDays} {streakDays === 1 ? 'Day' : 'Days'}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6 pb-28 md:pb-12 sm:px-6">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:gap-4">
          {/* Greeting & 2 Independent Progress Bars */}
          <div className="card-elevated p-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-800 via-blue-600 to-cyan-500 text-sm font-black text-white shadow-sm">
                {(userName.trim()[0] || 'W').toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  Self-Study Space
                </p>
                <p className="truncate text-sm font-extrabold text-slate-900">
                  {userName}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/70 space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Basic English</span>
                  <span className="font-extrabold text-blue-700">
                    {completedChaptersCount}/64 Ch.
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-sky-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 transition-all duration-500"
                    style={{
                      width: `${completedChaptersCount > 0 ? Math.max(4, basicPct) : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-1 border-t border-slate-200/70">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Grammar in Use</span>
                  <span className="font-extrabold text-emerald-700">
                    {completedGrammarUnitsCount}/145 Units
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-500"
                    style={{
                      width: `${completedGrammarUnitsCount > 0 ? Math.max(4, giuPct) : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Focused Navigation Links */}
          <nav className="card-elevated p-2.5 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-sm shadow-blue-600/25'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-sky-100 text-blue-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Status Indicator */}
          <div className="mt-auto rounded-xl border border-slate-200/80 bg-white/80 p-3.5 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-extrabold text-blue-700">
              <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
              <span>Connection</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              Storage:{' '}
              <strong className="text-slate-700">
                {storageMode === 'supabase' ? 'Supabase Cloud' : 'Local Active'}
              </strong>
              <br />
              Audio:{' '}
              <strong className="text-slate-700">
                {aiLive ? 'Gemini Studio HD' : 'Browser Voice'}
              </strong>
            </p>
          </div>
        </aside>

        {/* Page Body */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Mobile Bottom Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-1 px-3 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[11px] font-bold transition-all ${
                  active
                    ? 'bg-sky-50 text-blue-700'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <div
                  className={`flex h-7 w-11 items-center justify-center rounded-xl transition-colors ${
                    active ? 'bg-blue-600 text-white shadow-xs' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
