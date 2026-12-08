'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  History,
  Layers,
  Mic,
  Play,
  Repeat,
  Search,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react';
import {
  GIU_DIAGNOSTIC,
  GIU_SECTIONS,
  GIU_TOTAL_UNITS,
  GIU_UNITS,
} from '@/lib/curriculum/grammar-in-use/meta';
import { computeGrammarInUseSummary } from '@/lib/curriculum/grammar-in-use/analytics';
import { GrammarUnitProgress } from '@/types/domain';

interface GrammarInUseHubProps {
  progressMap: Record<string, GrammarUnitProgress>;
}

const SECTION_ACCENTS = [
  'bg-sky-50 text-blue-700 border-sky-200',
  'bg-emerald-50 text-emerald-700 border-emerald-200',
  'bg-indigo-50 text-indigo-700 border-indigo-200',
  'bg-amber-50 text-amber-800 border-amber-200',
];

export function GrammarInUseHub({ progressMap }: GrammarInUseHubProps) {
  const summary = useMemo(
    () => computeGrammarInUseSummary(progressMap),
    [progressMap]
  );

  const [selectedSection, setSelectedSection] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSectionProgress, setShowSectionProgress] = useState(false);
  const [showStudyGuide, setShowStudyGuide] = useState(false);
  const [diagAnswers, setDiagAnswers] = useState<Record<number, string>>({});
  const [expandedSections, setExpandedSections] = useState<number[]>(() => [
    summary.activeSection.section,
  ]);

  const isSearching = searchQuery.trim().length > 0;

  function toggleSection(secNum: number) {
    setExpandedSections((prev) =>
      prev.includes(secNum) ? prev.filter((s) => s !== secNum) : [...prev, secNum]
    );
  }

  const recommendedDiagUnits = useMemo(() => {
    const unitSet = new Set<number>();
    for (const item of GIU_DIAGNOSTIC) {
      const picked = diagAnswers[item.section];
      if (picked && picked !== item.answer) {
        for (const u of item.units) unitSet.add(u);
      }
    }
    return Array.from(unitSet).sort((a, b) => a - b);
  }, [diagAnswers]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GIU_SECTIONS.filter(
      (s) => selectedSection === 'all' || s.section === selectedSection
    )
      .map((sec) => {
        const units = GIU_UNITS.filter(
          (u) =>
            u.section === sec.section &&
            (!q ||
              u.titleEn.toLowerCase().includes(q) ||
              u.titleId.toLowerCase().includes(q) ||
              `unit ${u.unit}` === q ||
              String(u.unit) === q)
        );
        return { sec, units };
      })
      .filter((g) => g.units.length > 0);
  }, [selectedSection, searchQuery]);

  const allExpanded =
    filteredSections.length > 0 &&
    filteredSections.every((g) => expandedSections.includes(g.sec.section));

  return (
    <div className="space-y-5">
      {/* HERO */}
      <section className="card-elevated overflow-hidden">
        <div className="bg-gradient-to-br from-slate-900 via-blue-800 to-cyan-600 p-5 sm:p-7 text-white space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                <BookMarked className="h-3.5 w-3.5 shrink-0" />
                16 Sections • 145 Units
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Reference & Contextual Practice (145 Units)
              </h1>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                Completely separate from Basic English. Study sequentially from Unit 1 or jump
                straight to any grammar topic you want to master today.
              </p>
            </div>

            <Link
              href={`/grammar-in-use/${summary.nextUnit.unit}`}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-blue-800 shadow-md hover:bg-sky-50 active:translate-y-0.5 transition-all"
            >
              <Play className="h-4 w-4 fill-blue-700" />
              <span>
                Open Unit {summary.nextUnit.unit}: {summary.nextUnit.titleEn}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Progress Bar */}
          <div className="rounded-2xl bg-white/15 backdrop-blur-xs p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span>
                Module Progress: {summary.completedUnitsCount} / {GIU_TOTAL_UNITS} Units Completed
              </span>
              <span>{summary.completionPct}% Done</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{
                  width: `${Math.max(summary.completedUnitsCount > 0 ? 3 : 0, summary.completionPct)}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  {summary.completedUnitsCount}/{GIU_TOTAL_UNITS}
                </p>
                <p className="text-[11px] text-sky-100 font-semibold">Units Done</p>
              </div>
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  {summary.totalRoundsPracticed}x
                </p>
                <p className="text-[11px] text-sky-100 font-semibold">Practice Rounds</p>
              </div>
              <div className="rounded-xl bg-white/15 px-2.5 py-2">
                <p className="text-base sm:text-lg font-extrabold">
                  Section {summary.activeSection.section}
                </p>
                <p className="text-[11px] text-sky-100 font-semibold truncate">
                  {summary.activeSection.titleEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Flow + Breakdown & Study Guide */}
        <div className="bg-white px-5 py-4 border-t border-slate-100 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold text-slate-700">
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Sparkles className="h-4 w-4 shrink-0 text-blue-600" />
              <span>1. Rules & 2D Contrast</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Layers className="h-4 w-4 shrink-0 text-indigo-600" />
              <span>2. Situations</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Wrench className="h-4 w-4 shrink-0 text-amber-600" />
              <span>3. Right or Wrong?</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
              <Mic className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>4. Nuance & Audio</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => setShowSectionProgress((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span>16-Section Breakdown & History</span>
              {showSectionProgress ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowStudyGuide((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5 text-emerald-600" />
              <span>Quick Study Guide</span>
              {showStudyGuide ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION PROGRESS PANEL */}
      {showSectionProgress && (
        <section className="card-elevated p-5 sm:p-6 space-y-5 animate-pop-in">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Progress by Section (1–16)
            </h2>
            <span className="text-xs font-bold text-slate-500">
              Click any section to open its units
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.sectionStats.map((st) => (
              <button
                key={st.section}
                type="button"
                onClick={() => {
                  setSelectedSection(st.section);
                  setExpandedSections([st.section]);
                  setShowSectionProgress(false);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left hover:border-blue-400 hover:bg-white transition-all cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] font-extrabold">
                  <span className="text-blue-600">
                    Sec. {st.section} (U{st.unitRange[0]}–{st.unitRange[1]})
                  </span>
                  <span className="text-slate-700">
                    {st.completedCount}/{st.totalCount}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-slate-900 truncate">{st.titleEn}</p>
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
                <span>Recently Practised Units</span>
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {summary.recentActivities.slice(0, 6).map((act) => (
                  <Link
                    key={act.unitNumber}
                    href={`/grammar-in-use/${act.unitNumber}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 hover:border-blue-400"
                  >
                    <p className="truncate text-xs font-extrabold text-slate-900">
                      Unit {act.unitNumber}: {act.titleEn}
                    </p>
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

      {/* STUDY GUIDE */}
      {showStudyGuide && (
        <section className="card-elevated p-5 sm:p-6 space-y-4 animate-pop-in">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Quick Study Guide
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Try a few quick sentences below. If you miss one, we will highlight the exact Units
              to study first.
            </p>
          </div>

          {recommendedDiagUnits.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
              <p className="text-xs font-extrabold text-amber-900">
                💡 Recommended Units for You:
              </p>
              <div className="flex flex-wrap gap-2">
                {recommendedDiagUnits.map((uNum) => {
                  const uMeta = GIU_UNITS.find((u) => u.unit === uNum);
                  return (
                    <Link
                      key={uNum}
                      href={`/grammar-in-use/${uNum}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-amber-300 px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-sky-50"
                    >
                      <span>
                        Unit {uNum}: {uMeta?.titleEn}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {GIU_DIAGNOSTIC.map((item) => {
              const sec = GIU_SECTIONS.find((s) => s.section === item.section);
              const picked = diagAnswers[item.section];
              return (
                <div
                  key={item.section}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-blue-700">
                    <span>
                      Section {item.section}: {sec?.titleEn}
                    </span>
                    {picked && picked !== item.answer && (
                      <Link
                        href={`/grammar-in-use/${item.units[0]}`}
                        className="text-rose-700 underline"
                      >
                        Study Unit {item.units.join(' & ')} →
                      </Link>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {item.sentence}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.options.map((opt) => {
                      const isPicked = picked === opt;
                      const isRight = opt === item.answer;
                      let cls =
                        'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                      if (picked) {
                        if (isRight) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                        } else if (isPicked) {
                          cls = 'border-rose-400 bg-rose-50 text-rose-800 line-through';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setDiagAnswers((prev) => ({ ...prev, [item.section]: opt }))
                          }
                          className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SEARCH & SECTION FILTERS */}
      <section className="card-elevated p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 145 units (e.g. Present perfect, used to, passive, 42, phrasal)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (allExpanded) {
                setExpandedSections([]);
              } else {
                setExpandedSections(filteredSections.map((g) => g.sec.section));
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
            onClick={() => setSelectedSection('all')}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
              selectedSection === 'all'
                ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
                : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-blue-300'
            }`}
          >
            All (16 Sections)
          </button>
          {GIU_SECTIONS.map((sec) => {
            const doneInSec = GIU_UNITS.filter(
              (u) => u.section === sec.section && progressMap[String(u.unit)]?.completed
            ).length;
            const totalInSec = sec.unitRange[1] - sec.unitRange[0] + 1;
            const active = selectedSection === sec.section;
            return (
              <button
                key={sec.section}
                type="button"
                onClick={() => {
                  setSelectedSection(sec.section);
                  setExpandedSections([sec.section]);
                }}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-blue-300'
                }`}
              >
                {sec.section}. {sec.titleEn} ({doneInSec}/{totalInSec})
              </button>
            );
          })}
        </div>
      </section>

      {/* COMPACT ACCORDION LIST */}
      <div className="space-y-3">
        {filteredSections.map(({ sec, units }) => {
          const secDone = units.filter(
            (u) => progressMap[String(u.unit)]?.completed
          ).length;
          const accent = SECTION_ACCENTS[(sec.section - 1) % SECTION_ACCENTS.length];
          const isOpen =
            isSearching ||
            selectedSection !== 'all' ||
            expandedSections.includes(sec.section);

          return (
            <section key={sec.section} className="card-elevated overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection(sec.section)}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left bg-white hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${accent}`}
                    >
                      Section {sec.section} • Units {sec.unitRange[0]}–{sec.unitRange[1]}
                    </span>
                    <span className="text-xs font-extrabold text-slate-500">
                      {secDone}/{units.length} Done
                    </span>
                  </div>
                  <h2 className="mt-1 text-sm sm:text-base font-extrabold text-slate-900 truncate">
                    {sec.titleEn}
                  </h2>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="hidden sm:inline-block text-xs font-bold text-blue-600">
                    {isOpen ? 'Hide' : `Show ${units.length} Units`}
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
                  {units.map((u) => {
                    const prog = progressMap[String(u.unit)];
                    const isDone = Boolean(prog?.completed);
                    const isSuggestedNext =
                      u.unit === summary.nextUnit.unit && !isDone;
                    const isDiagFlagged = recommendedDiagUnits.includes(u.unit) && !isDone;

                    return (
                      <Link
                        key={u.unit}
                        href={`/grammar-in-use/${u.unit}`}
                        className={`group flex items-start justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                          isSuggestedNext
                            ? 'border-blue-300 bg-sky-50/70 hover:border-blue-500 shadow-xs'
                            : 'border-slate-200/90 bg-white hover:border-blue-400 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-600 text-white'
                                : isSuggestedNext
                                ? 'bg-gradient-to-br from-blue-800 via-blue-600 to-cyan-500 border-blue-700 text-white'
                                : 'bg-slate-50 border-slate-200 text-blue-800 group-hover:border-blue-300'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <span>{u.unit}</span>
                            )}
                          </div>

                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-extrabold text-blue-600">
                                Unit {u.unit}
                              </span>
                              {isSuggestedNext && (
                                <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                                  <Flame className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                                  Up Next
                                </span>
                              )}
                              {isDiagFlagged && (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                                  Recommended
                                </span>
                              )}
                              {isDone && prog && (
                                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                                  ✓ {prog.roundsCompleted}x
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2">
                              {u.titleEn}
                            </h3>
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
