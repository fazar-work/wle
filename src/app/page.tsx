import Link from 'next/link';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  GraduationCap,
  Layers,
  Mic,
  Sparkles,
} from 'lucide-react';
import { WleLogoMark } from '@/components/ui/CoachMascot';
import { getAuthenticatedUser } from '@/lib/db/repository';

export default async function HomePage() {
  const identity = await getAuthenticatedUser();
  const primaryHref = identity ? '/basic-english' : '/masuk';

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FF] overflow-x-hidden">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <WleLogoMark size="sm" />
            <div className="leading-tight">
              <span className="flex items-center gap-1 text-xl font-black tracking-tight text-slate-900">
                <span>WLE</span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              </span>
              <span className="block text-[11px] font-semibold tracking-wide text-slate-500">
                We Learn English
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!identity && (
              <Link
                href="/masuk"
                className="hidden sm:inline-flex items-center rounded-xl px-4 py-2 text-sm font-bold text-blue-700 hover:bg-sky-50 transition-colors"
              >
                Sign In
              </Link>
            )}
            <Link
              href={primaryHref}
              className="btn-fun-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-extrabold"
            >
              <span>{identity ? 'Open Study Space' : 'Start Learning'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-16 space-y-14">
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-blue-700 shadow-xs">
              <Sparkles className="h-4 w-4 text-cyan-500" />
              <span>2 Independent Self-Study Programs • Learn at Your Own Pace</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Master English Step by Step{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Until It Feels Natural
              </span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Choose the module you want to practise today: build rock-solid foundations in{' '}
              <strong>Basic English (64 Chapters)</strong> or sharpen real-world sentence structure
              in <strong>English Grammar in Use (145 Units)</strong> with interactive 2D pattern
              boards and unlimited practice rounds.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
              <Link
                href={identity ? '/basic-english' : '/masuk'}
                className="btn-fun-primary inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-extrabold"
              >
                <GraduationCap className="h-5 w-5" />
                <span>Basic English (64 Chapters)</span>
              </Link>
              <Link
                href={identity ? '/grammar-in-use' : '/masuk'}
                className="btn-fun-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-extrabold"
              >
                <BookMarked className="h-5 w-5 text-emerald-600" />
                <span>Grammar in Use (145 Units)</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Independent progress tracking per module
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Lightweight 2D pattern boards + studio audio
              </span>
            </div>
          </div>

          {/* Two Independent Module Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card-elevated p-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-blue-700">
                <GraduationCap className="h-4 w-4" />
                Program 1 • Complete Foundations
              </span>
              <h2 className="text-xl font-extrabold text-slate-900">
                Basic English (64 Chapters + 50 Sound Labs)
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                Strengthen core essentials—<em>To Be, Have, Simple Present, Simple Past, Future,
                Prepositions</em>, everyday vocabulary, and pronunciation step by step.
              </p>
            </div>

            <div className="card-elevated p-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-800">
                <BookMarked className="h-4 w-4" />
                Program 2 • Intermediate Reference & Practice
              </span>
              <h2 className="text-xl font-extrabold text-slate-900">
                English Grammar in Use (16 Sections • 145 Units)
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                Master intermediate nuances—<em>Present Perfect vs Past, Modals, Conditionals,
                Passive, -ing vs to, Articles, Relative Clauses</em>, and <em>Phrasal Verbs</em>{' '}
                through real situations.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: Sparkles,
              cls: 'bg-blue-100 text-blue-700',
              title: 'Interactive 2D Contrast Boards',
              desc: 'Lightweight 2D word-block animations that show how patterns shift and compare meanings clearly.',
            },
            {
              icon: Layers,
              cls: 'bg-indigo-100 text-indigo-700',
              title: 'Unlimited Practice Rounds',
              desc: 'Build sentences from real situations, spot and fix errors, and replay fresh rounds until fluent.',
            },
            {
              icon: Mic,
              cls: 'bg-emerald-100 text-emerald-700',
              title: 'Listen & Speak Practice',
              desc: 'Includes normal (1.0x) and slow (0.75x) audio playback plus built-in browser voice recording.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card-elevated p-6 space-y-2.5">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.cls}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-xs font-medium text-slate-500 px-4">
        <strong>WLE (We Learn English)</strong> • Independent self-study space for Basic English (64 Chapters) & English Grammar in Use (145 Units).
      </footer>
    </div>
  );
}
