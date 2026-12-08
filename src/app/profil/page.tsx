import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Lock,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ProfileSettingsForm } from '@/components/profile/ProfileSettingsForm';
import { computeBasicEnglishSummary } from '@/lib/curriculum/basic-english-analytics';
import { computeGrammarInUseSummary } from '@/lib/curriculum/grammar-in-use/analytics';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';
import { isHdVoiceConfigured } from '@/lib/ai/voice-status';

export default async function ProfilPage() {
  const identity = await getAuthenticatedUser();
  if (!identity) redirect('/masuk');

  const profile = await getOrCreateProfile(identity);
  const basicSummary = computeBasicEnglishSummary(profile.basic_english_progress);
  const giuSummary = computeGrammarInUseSummary(profile.grammar_in_use_progress);

  const totalCompleted =
    basicSummary.completedChaptersCount + giuSummary.completedUnitsCount;
  const totalRounds =
    basicSummary.totalRoundsPracticed + giuSummary.totalRoundsPracticed;

  const milestones = [
    {
      id: 'first-lesson',
      title: 'First Step',
      desc: 'Complete your first chapter or unit',
      unlocked: totalCompleted >= 1,
      progress: `${Math.min(totalCompleted, 1)}/1`,
    },
    {
      id: 'streak-3',
      title: '3-Day Streak',
      desc: 'Study 3 days in a row',
      unlocked: profile.streak_days >= 3,
      progress: `${Math.min(profile.streak_days, 3)}/3 days`,
    },
    {
      id: 'basic-10',
      title: 'Basic Explorer',
      desc: 'Finish 10 Basic English chapters',
      unlocked: basicSummary.completedChaptersCount >= 10,
      progress: `${Math.min(basicSummary.completedChaptersCount, 10)}/10 ch.`,
    },
    {
      id: 'giu-10',
      title: 'Grammar Builder',
      desc: 'Finish 10 Grammar in Use units',
      unlocked: giuSummary.completedUnitsCount >= 10,
      progress: `${Math.min(giuSummary.completedUnitsCount, 10)}/10 units`,
    },
    {
      id: 'study-60',
      title: '1-Hour Club',
      desc: 'Reach 60 total study minutes',
      unlocked: profile.total_study_minutes >= 60,
      progress: `${Math.min(profile.total_study_minutes, 60)}/60 min`,
    },
    {
      id: 'rounds-5',
      title: 'Practice Pro',
      desc: 'Complete 5 practice rounds',
      unlocked: totalRounds >= 5,
      progress: `${Math.min(totalRounds, 5)}/5 rounds`,
    },
  ];
  const unlockedCount = milestones.filter((m) => m.unlocked).length;

  return (
    <AppShell
      userName={profile.full_name}
      streakDays={profile.streak_days}
      storageMode={identity.storageMode}
      aiLive={isHdVoiceConfigured()}
      completedChaptersCount={basicSummary.completedChaptersCount}
      completedGrammarUnitsCount={giuSummary.completedUnitsCount}
    >
      <div className="space-y-6">
        {/* Clean Profile Summary */}
        <section className="card-elevated p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                {profile.full_name}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {profile.email} • Daily goal: {profile.daily_study_minutes} mins
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-800">
                <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
                <span>{profile.streak_days} Day Streak</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-extrabold text-blue-700">
                <Clock className="h-4 w-4" />
                <span>{profile.total_study_minutes} Study Mins</span>
              </span>
            </div>
          </div>

          {/* 2 Independent Module Progress Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  <GraduationCap className="h-4 w-4" />
                  <span>Basic English (64 Chapters)</span>
                </span>
                <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-extrabold text-white">
                  {basicSummary.completionPct}%
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {basicSummary.completedChaptersCount} / 64 Completed
              </p>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 transition-all"
                  style={{ width: `${basicSummary.completionPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="font-semibold text-slate-500">
                  {basicSummary.totalRoundsPracticed} practice rounds
                </span>
                <Link
                  href="/basic-english"
                  className="inline-flex items-center gap-1 font-extrabold text-blue-600 hover:underline"
                >
                  <span>Open Module</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  <BookMarked className="h-4 w-4" />
                  <span>English Grammar in Use (145 Units)</span>
                </span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-extrabold text-white">
                  {giuSummary.completionPct}%
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {giuSummary.completedUnitsCount} / 145 Completed
              </p>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${giuSummary.completionPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="font-semibold text-slate-500">
                  {giuSummary.totalRoundsPracticed} practice rounds
                </span>
                <Link
                  href="/grammar-in-use"
                  className="inline-flex items-center gap-1 font-extrabold text-emerald-700 hover:underline"
                >
                  <span>Open Module</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Settings Form */}
        <ProfileSettingsForm profile={profile} />

        {/* Study Milestones */}
        <section className="card-elevated p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Study Milestones
              </h2>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700 border border-blue-200/80">
              {unlockedCount} / {milestones.length} Unlocked
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl border p-4 space-y-2 transition-colors ${
                  m.unlocked
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-extrabold ${
                      m.unlocked ? 'text-emerald-800' : 'text-slate-700'
                    }`}
                  >
                    {m.unlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    )}
                    {m.title}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      m.unlocked
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {m.progress}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
