'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  GraduationCap,
  History,
  Layers,
  Mic,
  Play,
  Repeat,
  Search,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  BASIC_ENGLISH_CHAPTER_LIST,
  BASIC_ENGLISH_MODULES,
} from '@/lib/curriculum/basic-english-curriculum';
import { computeBasicEnglishSummary } from '@/lib/curriculum/basic-english-analytics';
import { BasicChapterProgress } from '@/types/domain';

interface BasicEnglishHubProps {
  progressMap: Record<string, BasicChapterProgress>;
}

const MODULE_EN_TITLES: Record<number, string> = {
  1: 'Module 1: To Be Foundations & Adjectives',
  2: 'Module 2: Possession & Simple Present',
  3: 'Module 3: Simple Past & Irregular Verbs',
  4: 'Module 4: Future Forms & Modals',
  5: 'Module 5: Progressive & Perfect Tenses',
  6: 'Module 6: Pronouns, Articles & Determiners',
  7: 'Module 7: Prepositions & Time Expressions',
  8: 'Module 8: Questions, Commands & Connectors',
  9: 'Module 9: Everyday Expressions & Master Review',
};

const MODULE_BADGE_STYLES = {
  sky: 'bg-sky-50 text-blue-700 border-sky-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
};

export function BasicEnglishHub({ progressMap }: BasicEnglishHubProps) {
  const summary = useMemo(
    () => computeBasicEnglishSummary(progressMap),
    [progressMap]
  );

  const [selectedModule, setSelectedModule] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModuleProgress, setShowModuleProgress] = useState(false);
  const [expandedModules, setExpandedModules] = useState<number[]>(() => [
    summary.activeModule.moduleNumber,
  ]);

  const isSearching = searchQuery.trim().length > 0;

  function toggleModule(modNum: number) {
    setExpandedModules((prev) =>
      prev.includes(modNum) ? prev.filter((m) => m !== modNum) : [...prev, modNum]
    );
  }

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BASIC_ENGLISH_MODULES.filter(
      (m) => selectedModule === 'all' || m.moduleNumber === selectedModule
    )
      .map((mod) => {
        const chapters = BASIC_ENGLISH_CHAPTER_LIST.filter(
          (ch) =>
            ch.moduleNumber === mod.moduleNumber &&
            (!q ||
              ch.titleEn.toLowerCase().includes(q) ||
              ch.titleId.toLowerCase().includes(q) ||
              `chapter ${ch.chapterNumber}` === q ||
              String(ch.chapterNumber) === q)
        );
        return { mod, chapters };
      })
      .filter((g) => g.chapters.length > 0);
  }, [selectedModule, searchQuery]);

  const allExpanded =
    filteredModules.length > 0 &&
    filteredModules.every((g) => expandedModules.includes(g.mod.moduleNumber));

  return (
    <div className="space-y-5">
      {/* HERO */}
      <section className="card-elevated overflow-hidden">
        <div className="bg-gradient-to-br from-blue-800 via-blue-600 to-cyan-500 p-5 sm:p-7 text-white space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                9 Modules • 64 Chapters
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Basic English Curriculum
              </h1>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                An independent foundation course you can explore in any order. Includes interactive
                2D pattern boards, spoken vocabulary, sentence builders, and unlimited drills.
              </p>
            </div>

            <Link
              href={`/basic-english/${summary.nextChapter.chapterNumber}`}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-blue-800 shadow-md hover:bg-sky-50 active:translate-y-0.5 transition-all"
            >
              <Play className="h-4 w-4 fill-blue-700" />
              <span>
                Start Chapter {summary.nextChapter.chapterNumber}: {summary.nextChapter.titleEn}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Progress Bar */}
          <div className="rounded-2xl bg-white/15 backdrop-blur-xs p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span>Module Progress: {summary.completedChaptersCount} / 64 Chapters Completed</span>
              <span>{summary.completionPct}% Done</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{
                  width: `${Math.max(summary.completedChaptersCount > 0 ? 4 : 0, summary.completionPct)}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  {summary.completedChaptersCount}/64
                </p>
                <p className="text-[11px] text-sky-100 font-semibold">Chapters Done</p>
              </div>
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  {summary.totalRoundsPracticed}x
                </p>
                <p className="text-[11px] text-sky-100 font-semibold">Practice Rounds</p>
              </div>
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  {summary.totalMasteredVocab}
                </p>
                <p className="text-[11px] text-sky-100 font-semibold">Active Words</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Step Flow + Module Breakdown Toggle */}
        <div className="bg-white px-5 py-4 border-t border-slate-100 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-bold text-slate-700">
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Sparkles className="h-4 w-4 shrink-0 text-blue-600" />
              <span>1. 2D Pattern</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <BookOpen className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>2. 12 Vocab</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Layers className="h-4 w-4 shrink-0 text-indigo-600" />
              <span>3. Build Sentences</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Zap className="h-4 w-4 shrink-0 text-amber-500" />
              <span>4. Speed Drill</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Mic className="h-4 w-4 shrink-0 text-rose-500" />
              <span>5. Speak Lab</span>
            </div>
          </div>

          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => setShowModuleProgress((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span>Module Breakdown & Recent History</span>
              {showModuleProgress ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* MODULE BREAKDOWN PANEL */}
      {showModuleProgress && (
        <section className="card-elevated p-5 sm:p-6 space-y-5 animate-pop-in">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Progress by Module (1–9)
            </h2>
            <span className="text-xs font-bold text-slate-500">
              Click any module to open its chapters
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {summary.moduleStats.map((st) => (
              <button
                key={st.moduleNumber}
                type="button"
                onClick={() => {
                  setSelectedModule(st.moduleNumber);
                  setExpandedModules([st.moduleNumber]);
                  setShowModuleProgress(false);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left hover:border-blue-400 hover:bg-white transition-all cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] font-extrabold">
                  <span className="text-blue-600">
                    Ch. {st.chapterRange[0]}–{st.chapterRange[1]}
                  </span>
                  <span className="text-slate-700">
                    {st.completedCount}/{st.totalCount}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-slate-900 truncate">
                  {MODULE_EN_TITLES[st.moduleNumber] ?? `Module ${st.moduleNumber}`}
                </p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-sky-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${st.pct}%` }}
                  />
                </div>
                <p className="text-[10px] font-semibold text-slate-500">
                  {st.roundsTotal > 0 ? `${st.roundsTotal} practice rounds` : 'Not started yet'}
                </p>
              </button>
            ))}
          </div>

          {summary.recentActivities.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                <History className="h-3.5 w-3.5" />
                <span>Recently Practised Chapters</span>
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {summary.recentActivities.slice(0, 6).map((act) => (
                  <Link
                    key={act.chapterNumber}
                    href={`/basic-english/${act.chapterNumber}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 hover:border-blue-400"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-slate-900">
                        Chapter {act.chapterNumber}: {act.titleEn}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      {act.roundsCompleted}x
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* SEARCH & MODULE FILTERS */}
      <section className="card-elevated p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters or topics (e.g. To Be, Simple Past, 12, Irregular)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (allExpanded) {
                setExpandedModules([]);
              } else {
                setExpandedModules(filteredModules.map((g) => g.mod.moduleNumber));
              }
            }}
            className="shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-700 hover:border-blue-400 hover:text-blue-700 cursor-pointer"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedModule('all')}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
              selectedModule === 'all'
                ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
                : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-blue-300'
            }`}
          >
            All (9 Modules)
          </button>
          {BASIC_ENGLISH_MODULES.map((m) => {
            const doneInMod = BASIC_ENGLISH_CHAPTER_LIST.filter(
              (c) =>
                c.moduleNumber === m.moduleNumber &&
                progressMap[String(c.chapterNumber)]?.completed
            ).length;
            const totalInMod = m.chapterRange[1] - m.chapterRange[0] + 1;
            const active = selectedModule === m.moduleNumber;
            return (
              <button
                key={m.moduleNumber}
                type="button"
                onClick={() => {
                  setSelectedModule(m.moduleNumber);
                  setExpandedModules([m.moduleNumber]);
                }}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-blue-300'
                }`}
              >
                Module {m.moduleNumber} ({doneInMod}/{totalInMod})
              </button>
            );
          })}
        </div>
      </section>

      {/* COMPACT ACCORDION LIST */}
      <div className="space-y-3">
        {filteredModules.map(({ mod, chapters }) => {
          const modDone = chapters.filter(
            (c) => progressMap[String(c.chapterNumber)]?.completed
          ).length;
          const isOpen =
            isSearching ||
            selectedModule !== 'all' ||
            expandedModules.includes(mod.moduleNumber);

          return (
            <section key={mod.moduleNumber} className="card-elevated overflow-hidden">
              <button
                type="button"
                onClick={() => toggleModule(mod.moduleNumber)}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left bg-white hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
                        MODULE_BADGE_STYLES[mod.themeColor]
                      }`}
                    >
                      Chapters {mod.chapterRange[0]}–{mod.chapterRange[1]}
                    </span>
                    <span className="text-xs font-extrabold text-slate-500">
                      {modDone}/{chapters.length} Done
                    </span>
                  </div>
                  <h2 className="mt-1 text-sm sm:text-base font-extrabold text-slate-900 truncate">
                    {MODULE_EN_TITLES[mod.moduleNumber] ?? `Module ${mod.moduleNumber}`}
                  </h2>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="hidden sm:inline-block text-xs font-bold text-blue-600">
                    {isOpen ? 'Hide' : `Show ${chapters.length} Chapters`}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/40 p-3.5 sm:p-4 grid gap-2.5 sm:grid-cols-2">
                  {chapters.map((ch) => {
                    const prog = progressMap[String(ch.chapterNumber)];
                    const isDone = Boolean(prog?.completed);
                    const isRecommendedNext =
                      ch.chapterNumber === summary.nextChapter.chapterNumber && !isDone;

                    return (
                      <Link
                        key={ch.chapterNumber}
                        href={`/basic-english/${ch.chapterNumber}`}
                        className={`group flex items-start justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                          isRecommendedNext
                            ? 'border-blue-300 bg-sky-50/70 hover:border-blue-500 shadow-xs'
                            : 'border-slate-200/90 bg-white hover:border-blue-400 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-600 text-white'
                                : isRecommendedNext
                                ? 'bg-gradient-to-br from-blue-800 via-blue-600 to-cyan-500 border-blue-700 text-white'
                                : 'bg-slate-50 border-slate-200 text-blue-800 group-hover:border-blue-300'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <span>{ch.chapterNumber}</span>
                            )}
                          </div>

                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-extrabold text-blue-600">
                                Chapter {ch.chapterNumber}
                              </span>
                              {isRecommendedNext && (
                                <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                                  <Flame className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                                  Up Next
                                </span>
                              )}
                              {isDone && prog && (
                                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                                  ✓ {prog.roundsCompleted}x
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-1">
                              {ch.titleEn}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-1">
                              🎙️ {ch.pronunciationTag}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 mt-1 text-slate-400 group-hover:text-blue-600 transition-colors">
                          {isDone ? (
                            <Repeat className="h-4 w-4" />
                          ) : (
                            <ArrowRight className="h-4 w-4" />
                          )}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
