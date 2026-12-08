'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Flame,
  Keyboard,
  Layers,
  Loader2,
  Mic,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Turtle,
  Volume2,
  Wrench,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { WordBlockAnimator2D } from '@/components/video/MotionBoard2D';
import { CoachMascot } from '@/components/ui/CoachMascot';
import { InlineFormattedText } from '@/components/ui/FormattedText';
import { SpeechRecorder } from '@/components/ui/SpeechRecorder';
import { playCelebrateSound } from '@/lib/ui/sound-fx';
import { launchConfetti } from '@/lib/ui/confetti';
import type {
  GiuBuilderExercise,
  GiuFixExercise,
  GiuGapExercise,
  GrammarInUseUnitBundle,
} from '@/lib/curriculum/grammar-in-use/bundle';
import type { GrammarUnitProgress } from '@/types/domain';

interface GrammarInUsePlayerProps {
  unit: GrammarInUseUnitBundle;
  nextUnitTitle: string | null;
  initialProgress: GrammarUnitProgress | null;
}

type StepNumber = 1 | 2 | 3 | 4 | 5;

const STEP_LABELS: Array<{ num: 1 | 2 | 3 | 4; short: string }> = [
  { num: 1, short: '1. Rules & 2D' },
  { num: 2, short: '2. Situations' },
  { num: 3, short: '3. Right / Wrong' },
  { num: 4, short: '4. Nuance & Audio' },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function normalizeSentence(raw: string): string {
  return raw
    .replace(/[’‘`]/g, "'")
    .replace(/\s+([.?!,;:])/g, '$1')
    .replace(/[.?!]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function joinChips(chips: string[]): string {
  let out = '';
  for (const chip of chips) {
    if (/^[.?!,:;]$/.test(chip)) {
      out = `${out.trimEnd()}${chip}`;
    } else {
      out = out ? `${out} ${chip}` : chip;
    }
  }
  return out.trim();
}

function computeSpeechMatchPct(target: string, spoken: string): number {
  const cleanWords = (s: string) =>
    s
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  const tWords = cleanWords(target);
  const sSet = new Set(cleanWords(spoken));
  if (tWords.length === 0 || sSet.size === 0) return 0;
  const matched = tWords.filter((w) => sSet.has(w)).length;
  return Math.round((matched / tWords.length) * 100);
}

export function GrammarInUsePlayer({
  unit,
  nextUnitTitle,
  initialProgress,
}: GrammarInUsePlayerProps) {
  const [step, setStep] = useState<StepNumber>(1);
  const [roundSeed, setRoundSeed] = useState(0);
  const [isExtraDrillMode, setIsExtraDrillMode] = useState(false);
  const [slowAudio, setSlowAudio] = useState(false);

  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const startTimeRef = useRef<number>(0);
  const [loadingAudioText, setLoadingAudioText] = useState<string | null>(null);

  // Step 2: Situational Sentence Builder
  const [builderQueue, setBuilderQueue] = useState<GiuBuilderExercise[]>(
    unit.situationalBuilders
  );
  const [builderPos, setBuilderPos] = useState(0);
  const [pickedChips, setPickedChips] = useState<number[]>([]);
  const [typingMode, setTypingMode] = useState(false);
  const [typedDraft, setTypedDraft] = useState('');
  const [builderResult, setBuilderResult] = useState<'correct' | 'wrong' | null>(null);
  const seenBuilderRef = useRef<Set<string>>(new Set());

  // Step 3: Right or Wrong? (Benar atau Perbaiki?)
  const [fixQueue, setFixQueue] = useState<GiuFixExercise[]>(unit.sentenceFixes);
  const [fixPos, setFixPos] = useState(0);
  const [fixStage, setFixStage] = useState<'judge' | 'repair' | 'done'>('judge');
  const [fixOutcome, setFixOutcome] = useState<'correct' | 'wrong' | null>(null);
  const [fixChipsPicked, setFixChipsPicked] = useState<number[]>([]);
  const [fixTypingMode, setFixTypingMode] = useState(false);
  const [fixTypedDraft, setFixTypedDraft] = useState('');
  const seenFixRef = useRef<Set<string>>(new Set());

  // Step 4: Contrastive Nuance Gaps (12+) + Shadowing (4)
  const [gapQueue, setGapQueue] = useState<GiuGapExercise[]>(unit.nuanceGaps);
  const [gapPos, setGapPos] = useState(0);
  const [selectedGapOpt, setSelectedGapOpt] = useState<string | null>(null);
  const [inShadowSubstep, setInShadowSubstep] = useState(false);
  const [shadowPos, setShadowPos] = useState(0);
  const [spokenText, setSpokenText] = useState('');
  const seenGapRef = useRef<Set<string>>(new Set());

  const missedItemsRef = useRef<
    Array<{ prompt: string; correctAnswer: string; explanation: string }>
  >([]);

  // Step 5: Completion
  const [savingProgress, setSavingProgress] = useState(false);
  const [savedRounds, setSavedRounds] = useState(initialProgress?.roundsCompleted ?? 0);
  const [loadingExtraBatch, setLoadingExtraBatch] = useState(false);
  const savedThisRunRef = useRef(false);

  useEffect(() => {
    startTimeRef.current = Date.now();
    const cache = audioCacheRef.current;
    return () => {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
        activeAudioRef.current = null;
      }
      cache.forEach((u) => URL.revokeObjectURL(u));
      cache.clear();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const playChime = useCallback((correct: boolean) => {
    if (typeof window === 'undefined') return;
    try {
      if (!audioCtxRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const notes = correct ? [523.25, 659.25, 783.99] : [277.18, 220];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.075);
        gain.gain.setValueAtTime(0.09, now + i * 0.075);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.075 + 0.22);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + i * 0.075);
        osc.stop(now + i * 0.075 + 0.23);
      });
    } catch {
      // Abaikan pembatasan autoplay browser
    }
  }, []);

  const speakEnglish = useCallback(
    async (rawText: string, forceSlow?: boolean) => {
      const clean = rawText.replace(/\*\*/g, '').trim();
      if (!clean) return;
      const useSlow = forceSlow ?? slowAudio;

      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
        activeAudioRef.current = null;
      }

      const key = `oliver|${clean}`;
      let blobUrl = audioCacheRef.current.get(key) ?? null;

      if (!blobUrl) {
        setLoadingAudioText(clean);
        try {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'synthesize',
              character: 'oliver',
              text: clean,
            }),
          });
          if (res.ok) {
            const blob = await res.blob();
            blobUrl = URL.createObjectURL(blob);
            audioCacheRef.current.set(key, blobUrl);
          }
        } catch {
          blobUrl = null;
        } finally {
          setLoadingAudioText(null);
        }
      }

      if (blobUrl) {
        const audio = new Audio(blobUrl);
        audio.preservesPitch = true;
        audio.playbackRate = useSlow ? 0.76 : 1.0;
        activeAudioRef.current = audio;
        await audio.play().catch(() => {});
        return;
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'en-GB';
        u.rate = useSlow ? 0.75 : 0.95;
        window.speechSynthesis.speak(u);
      }
    },
    [slowAudio]
  );

  // Simpan progres saat masuk Step 5
  useEffect(() => {
    if (step !== 5 || savedThisRunRef.current) return;
    savedThisRunRef.current = true;
    playCelebrateSound();
    launchConfetti();

    const elapsedMin = Math.max(
      4,
      Math.min(60, Math.round((Date.now() - startTimeRef.current) / 60000) || 10)
    );

    setSavingProgress(true);
    fetch('/api/grammar-in-use/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        unitNumber: unit.unitNumber,
        isExtraDrill: isExtraDrillMode,
        durationMinutes: elapsedMin,
        missedItems: missedItemsRef.current.slice(0, 6),
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.unitProgress?.roundsCompleted) {
          setSavedRounds(data.unitProgress.roundsCompleted);
        } else {
          setSavedRounds((r) => r + 1);
        }
      })
      .catch(() => {})
      .finally(() => setSavingProgress(false));
  }, [step, unit.unitNumber, isExtraDrillMode]);

  async function handleStartExtraDrillRound() {
    const nextSeed = roundSeed + 1;
    setLoadingExtraBatch(true);
    try {
      const res = await fetch('/api/grammar-in-use/extra-drill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unitNumber: unit.unitNumber,
          roundSeed: nextSeed,
        }),
      });
      const data = await res.json();
      if (
        res.ok &&
        data.situationalBuilders &&
        data.sentenceFixes &&
        data.nuanceGaps
      ) {
        setRoundSeed(nextSeed);
        setIsExtraDrillMode(true);
        savedThisRunRef.current = false;
        startTimeRef.current = Date.now();
        seenBuilderRef.current.clear();
        seenFixRef.current.clear();
        seenGapRef.current.clear();
        missedItemsRef.current = [];

        setBuilderQueue(data.situationalBuilders);
        setBuilderPos(0);
        setPickedChips([]);
        setTypedDraft('');
        setBuilderResult(null);

        setFixQueue(data.sentenceFixes);
        setFixPos(0);
        setFixStage('judge');
        setFixOutcome(null);
        setFixChipsPicked([]);
        setFixTypedDraft('');

        setGapQueue(data.nuanceGaps);
        setGapPos(0);
        setSelectedGapOpt(null);
        setInShadowSubstep(false);
        setShadowPos(0);

        setStep(2);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setLoadingExtraBatch(false);
    }
  }

  const currentBuilder = builderQueue[builderPos];
  const currentFix = fixQueue[fixPos];
  const currentGap = gapQueue[gapPos];
  const currentShadow = unit.shadowItems[shadowPos];

  // Handlers Step 2: Situational Builder
  function handleCheckBuilder() {
    if (!currentBuilder || builderResult !== null) return;
    const candidate = typingMode
      ? typedDraft
      : joinChips(pickedChips.map((idx) => currentBuilder.wordChips[idx]));

    const normUser = normalizeSentence(candidate);
    const valid = [
      currentBuilder.targetSentence,
      ...currentBuilder.acceptedVariants,
    ].map(normalizeSentence);

    const isRight = valid.includes(normUser);
    const firstTime = !seenBuilderRef.current.has(currentBuilder.id);
    seenBuilderRef.current.add(currentBuilder.id);

    playChime(isRight);
    setBuilderResult(isRight ? 'correct' : 'wrong');

    if (!isRight) {
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: currentBuilder.situation,
          correctAnswer: currentBuilder.targetSentence,
          explanation: unit.summaryId,
        });
      }
      setBuilderQueue((q) => [...q, currentBuilder]);
    }
  }

  function advanceBuilder() {
    setPickedChips([]);
    setTypedDraft('');
    setBuilderResult(null);
    if (builderPos < builderQueue.length - 1) {
      setBuilderPos((p) => p + 1);
    } else {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Handlers Step 3: Right or Wrong?
  function handleJudgeSentence(userSaysOk: boolean) {
    if (!currentFix || fixStage !== 'judge') return;
    const firstTime = !seenFixRef.current.has(currentFix.id);

    if (currentFix.isAlreadyOk) {
      seenFixRef.current.add(currentFix.id);
      const isRight = userSaysOk;
      playChime(isRight);
      setFixOutcome(isRight ? 'correct' : 'wrong');
      setFixStage('done');
      if (!isRight) {
        if (firstTime) {
          missedItemsRef.current.push({
            prompt: currentFix.shownSentence,
            correctAnswer: `${currentFix.correctSentence} (Sudah OK)`,
            explanation: currentFix.explanationId,
          });
        }
        setFixQueue((q) => [...q, currentFix]);
      }
      return;
    }

    // Kalimat sebenarnya SALAH (perlu diperbaiki)
    if (userSaysOk) {
      seenFixRef.current.add(currentFix.id);
      playChime(false);
      setFixOutcome('wrong');
      setFixStage('done');
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: currentFix.shownSentence,
          correctAnswer: currentFix.correctSentence,
          explanation: currentFix.explanationId,
        });
      }
      setFixQueue((q) => [...q, currentFix]);
    } else {
      // Tepat mendeteksi ada yang keliru -> lanjut susun perbaikannya!
      setFixStage('repair');
    }
  }

  function handleCheckFixRepair() {
    if (!currentFix || fixStage !== 'repair') return;
    const candidate = fixTypingMode
      ? fixTypedDraft
      : joinChips(fixChipsPicked.map((idx) => currentFix.wordChips[idx]));

    const normUser = normalizeSentence(candidate);
    const valid = [
      currentFix.correctSentence,
      ...currentFix.acceptedVariants,
    ].map(normalizeSentence);

    const isRight = valid.includes(normUser);
    const firstTime = !seenFixRef.current.has(currentFix.id);
    seenFixRef.current.add(currentFix.id);

    playChime(isRight);
    setFixOutcome(isRight ? 'correct' : 'wrong');
    setFixStage('done');

    if (!isRight) {
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: currentFix.shownSentence,
          correctAnswer: currentFix.correctSentence,
          explanation: currentFix.explanationId,
        });
      }
      setFixQueue((q) => [...q, currentFix]);
    }
  }

  function advanceFix() {
    setFixStage('judge');
    setFixOutcome(null);
    setFixChipsPicked([]);
    setFixTypedDraft('');
    if (fixPos < fixQueue.length - 1) {
      setFixPos((p) => p + 1);
    } else {
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Handlers Step 4: Contrastive Gaps + Shadowing
  function handleSelectGap(opt: string) {
    if (!currentGap || selectedGapOpt !== null) return;
    setSelectedGapOpt(opt);
    const isRight = opt === currentGap.correctAnswer;
    const firstTime = !seenGapRef.current.has(currentGap.id);
    seenGapRef.current.add(currentGap.id);

    playChime(isRight);
    if (!isRight) {
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: currentGap.sentenceWithBlank,
          correctAnswer: currentGap.correctAnswer,
          explanation: currentGap.explanationId,
        });
      }
      setGapQueue((q) => [...q, currentGap]);
    }
  }

  function advanceGap() {
    setSelectedGapOpt(null);
    if (gapPos < gapQueue.length - 1) {
      setGapPos((p) => p + 1);
    } else if (isExtraDrillMode || unit.shadowItems.length === 0) {
      setStep(5);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setInShadowSubstep(true);
      setShadowPos(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  const overallPct = useMemo(() => {
    if (step === 1) return 15;
    if (step === 2) {
      return 20 + Math.round(((builderPos + 1) / Math.max(1, builderQueue.length)) * 25);
    }
    if (step === 3) {
      return 45 + Math.round(((fixPos + 1) / Math.max(1, fixQueue.length)) * 25);
    }
    if (step === 4) {
      if (!inShadowSubstep) {
        return 70 + Math.round(((gapPos + 1) / Math.max(1, gapQueue.length)) * 22);
      }
      return 92 + Math.round(((shadowPos + 1) / Math.max(1, unit.shadowItems.length)) * 7);
    }
    return 100;
  }, [
    step,
    builderPos,
    builderQueue.length,
    fixPos,
    fixQueue.length,
    inShadowSubstep,
    gapPos,
    gapQueue.length,
    shadowPos,
    unit.shadowItems.length,
  ]);

  const builderPreview = currentBuilder
    ? joinChips(pickedChips.map((i) => currentBuilder.wordChips[i]))
    : '';
  const fixPreview = currentFix
    ? joinChips(fixChipsPicked.map((i) => currentFix.wordChips[i]))
    : '';
  const speechMatchPct = currentShadow
    ? computeSpeechMatchPct(currentShadow.sentence, spokenText)
    : 0;

  return (
    <div className="min-h-screen bg-[#F4F8FF] pb-16">
      {/* HEADER FOKUS TENANG */}
      <header className="sticky top-0 z-30 border-b border-sky-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/grammar-in-use"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-slate-600 hover:border-blue-400 hover:text-blue-700"
            >
              <X className="h-4 w-4" />
              <span>All 145 Units</span>
            </Link>

            <div className="text-center min-w-0">
              <p className="truncate text-xs sm:text-sm font-extrabold text-slate-900">
                Unit {unit.unitNumber}/145 • {unit.titleEn}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSlowAudio((s) => !s)}
              title="Toggle audio speed"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                slowAudio
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-sky-200 bg-[#F8FBFF] text-blue-700 hover:bg-sky-50'
              }`}
            >
              <Turtle className="h-3.5 w-3.5" />
              <span>{slowAudio ? '0.75x' : '1.0x'}</span>
            </button>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>

          {step <= 4 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {STEP_LABELS.map((item) => {
                const isCurrent = step === item.num;
                const isPassed = step > item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setInShadowSubstep(false);
                      setStep(item.num);
                    }}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-600 text-white'
                        : isPassed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#F8FBFF] text-slate-500 border border-sky-100'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-6 space-y-6">
        {/* =================================================================
            LANGKAH 1: PENJELASAN A/B/C & PAPAN KONTRAS 2D (LEFT PAGE)
           ================================================================= */}
        {step === 1 && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Section {unit.sectionNumber}: {unit.sectionTitleEn} • Unit {unit.unitNumber}
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {unit.titleEn}
                </h1>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                <InlineFormattedText text={unit.summaryId} />
              </p>

              {/* Papan Animasi Kontras 2D */}
              <WordBlockAnimator2D
                spec={unit.motionSpec}
                onPlayAudio={(s) => speakEnglish(s)}
                loadingAudio={loadingAudioText !== null}
              />

              {/* Bagian A, B, C, D seperti halaman kiri buku */}
              <div className="space-y-3.5">
                {unit.points.map((pt) => (
                  <div
                    key={pt.label}
                    className="rounded-2xl border border-sky-100 bg-[#F8FBFF] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xs font-extrabold text-white">
                        {pt.label}
                      </span>
                      <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                        {pt.headingId}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                      <InlineFormattedText text={pt.ruleId} />
                    </p>

                    <div className="space-y-2 pt-1">
                      {pt.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-white px-3.5 py-2.5"
                        >
                          <p className="text-xs sm:text-sm font-bold text-slate-800">
                            &ldquo;{ex}&rdquo;
                          </p>
                          <button
                            type="button"
                            onClick={() => speakEnglish(ex)}
                            className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-[#F8FBFF] px-2.5 py-1 text-[11px] font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
                          >
                            {loadingAudioText === ex ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                            <span>Listen</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Nuance Comparison */}
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                  ⚖️ Compare the Nuance:
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-sky-200 bg-white p-3.5 space-y-1">
                    <span className="text-[11px] font-extrabold uppercase text-blue-700">
                      {unit.contrast.leftLabel}
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      &ldquo;{unit.contrast.leftExample}&rdquo;
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-white p-3.5 space-y-1">
                    <span className="text-[11px] font-extrabold uppercase text-emerald-700">
                      {unit.contrast.rightLabel}
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      &ldquo;{unit.contrast.rightExample}&rdquo;
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-700">
                  💡 <InlineFormattedText text={unit.contrast.noteId} />
                </p>
              </div>

              {/* Common Pitfall */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span>Watch Out for Common Mistakes</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-xs font-bold text-rose-700 line-through">
                    ❌ {unit.pitfall.wrong}
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-emerald-800">
                    ✅ {unit.pitfall.right}
                  </div>
                </div>
                <p className="text-xs text-slate-700">
                  <strong>Why:</strong> <InlineFormattedText text={unit.pitfall.whyId} />
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep(2);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
              >
                <span>Start Contextual Practice</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 2: SUSUN KALIMAT DARI SITUASI NYATA
           ================================================================= */}
        {step === 2 && currentBuilder && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-extrabold text-indigo-700">
                  <Layers className="inline h-3.5 w-3.5 mr-1" />
                  Situation {builderPos + 1} / {builderQueue.length}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setTypingMode((m) => !m);
                    setBuilderResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
                >
                  <Keyboard className="h-3.5 w-3.5" />
                  <span>{typingMode ? 'Use Word Blocks' : 'Type Manually'}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  Read the situation and build the right sentence:
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  💬 {currentBuilder.situation}
                </div>
              </div>

              {typingMode ? (
                <input
                  type="text"
                  disabled={builderResult !== null}
                  value={typedDraft}
                  onChange={(e) => setTypedDraft(e.target.value)}
                  placeholder="Type the complete English sentence..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              ) : (
                <div className="space-y-4">
                  <div className="min-h-[68px] rounded-xl border-2 border-dashed border-sky-300 bg-slate-50 p-3.5 flex flex-wrap items-center gap-2">
                    {pickedChips.length === 0 ? (
                      <span className="text-xs font-semibold text-slate-400">
                        Tap the word blocks below in order...
                      </span>
                    ) : (
                      pickedChips.map((chipIdx, orderPos) => (
                        <button
                          key={`picked-${chipIdx}-${orderPos}`}
                          type="button"
                          disabled={builderResult !== null}
                          onClick={() =>
                            setPickedChips((prev) => prev.filter((_, idx) => idx !== orderPos))
                          }
                          className="rounded-xl border-2 border-b-4 border-blue-700 bg-blue-600 px-3 py-1.5 text-sm font-extrabold text-white cursor-pointer"
                        >
                          {currentBuilder.wordChips[chipIdx]}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {currentBuilder.wordChips.map((chip, idx) => {
                      const used = pickedChips.includes(idx);
                      return (
                        <button
                          key={`pool-${idx}-${chip}`}
                          type="button"
                          disabled={used || builderResult !== null}
                          onClick={() => setPickedChips((prev) => [...prev, idx])}
                          className={`rounded-xl border-2 border-b-4 px-3.5 py-2 text-sm font-extrabold transition-all ${
                            used
                              ? 'border-slate-200 bg-slate-100 text-transparent select-none'
                              : 'border-sky-200 border-b-sky-300 bg-white text-slate-800 hover:border-blue-400 hover:bg-sky-50 cursor-pointer'
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>

                  {pickedChips.length > 0 && builderResult === null && (
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        Preview: <strong className="text-slate-800">{builderPreview}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setPickedChips([])}
                        className="inline-flex items-center gap-1 font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    </div>
                  )}
                </div>
              )}

              {builderResult !== null && (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    builderResult === 'correct'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      {builderResult === 'correct' ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span>Spot on! Your sentence fits the situation.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-600" />
                          <span>Not quite — we will practise this one again shortly.</span>
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(currentBuilder.targetSentence)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-1 text-xs font-extrabold text-emerald-800 cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <p className="text-sm font-extrabold">
                    ✅ Correct Sentence: &ldquo;{currentBuilder.targetSentence}&rdquo;
                  </p>
                </div>
              )}

              <div className="pt-1">
                {builderResult === null ? (
                  <button
                    type="button"
                    disabled={
                      typingMode ? typedDraft.trim().length < 2 : pickedChips.length === 0
                    }
                    onClick={handleCheckBuilder}
                    className="btn-fun-primary w-full rounded-xl py-3.5 text-sm sm:text-base font-extrabold text-white disabled:opacity-40 cursor-pointer"
                  >
                    Check Sentence
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={advanceBuilder}
                    className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
                  >
                    <span>
                      {builderPos === builderQueue.length - 1
                        ? 'Next Step: Right or Wrong? →'
                        : 'Next Situation →'}
                    </span>
                  </button>
                )}
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 3: BENAR ATAU PERBAIKI? (RIGHT OR WRONG?)
           ================================================================= */}
        {step === 3 && currentFix && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-extrabold text-amber-900">
                  <Wrench className="h-3.5 w-3.5 text-amber-600" />
                  Sentence Check {fixPos + 1} / {fixQueue.length}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Decide if the sentence is OK or needs a fix
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  Is this sentence grammatically correct (Unit {unit.unitNumber})?
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900">
                  &ldquo;{currentFix.shownSentence}&rdquo;
                </p>
              </div>

              {fixStage === 'judge' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleJudgeSentence(true)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50/70 px-4 py-4 text-sm sm:text-base font-extrabold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Correct (OK)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJudgeSentence(false)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50/70 px-4 py-4 text-sm sm:text-base font-extrabold text-amber-900 hover:bg-amber-100 cursor-pointer"
                  >
                    <Wrench className="h-5 w-5 text-amber-600" />
                    <span>Needs Fixing</span>
                  </button>
                </div>
              )}

              {fixStage === 'repair' && (
                <div className="rounded-xl border border-blue-200 bg-white p-4 space-y-4 animate-pop-in">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-extrabold text-blue-700">
                      👍 Good catch! Now build the corrected sentence:
                    </p>
                    <button
                      type="button"
                      onClick={() => setFixTypingMode((m) => !m)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-extrabold text-blue-700 cursor-pointer"
                    >
                      {fixTypingMode ? 'Word Blocks' : 'Type'}
                    </button>
                  </div>

                  {fixTypingMode ? (
                    <input
                      type="text"
                      value={fixTypedDraft}
                      onChange={(e) => setFixTypedDraft(e.target.value)}
                      placeholder="Type the corrected sentence..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm sm:text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  ) : (
                    <div className="space-y-3">
                      <div className="min-h-[58px] rounded-xl border-2 border-dashed border-sky-300 bg-slate-50 p-3 flex flex-wrap items-center gap-2">
                        {fixChipsPicked.length === 0 ? (
                          <span className="text-xs font-semibold text-slate-400">
                            Tap the word blocks below to form the correct sentence...
                          </span>
                        ) : (
                          fixChipsPicked.map((chipIdx, pos) => (
                            <button
                              key={`fix-picked-${chipIdx}-${pos}`}
                              type="button"
                              onClick={() =>
                                setFixChipsPicked((prev) =>
                                  prev.filter((_, idx) => idx !== pos)
                                )
                              }
                              className="rounded-xl border-2 border-b-4 border-blue-700 bg-blue-600 px-3 py-1.5 text-sm font-extrabold text-white cursor-pointer"
                            >
                              {currentFix.wordChips[chipIdx]}
                            </button>
                          ))
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {currentFix.wordChips.map((chip, idx) => {
                          const used = fixChipsPicked.includes(idx);
                          return (
                            <button
                              key={`fix-pool-${idx}-${chip}`}
                              type="button"
                              disabled={used}
                              onClick={() => setFixChipsPicked((prev) => [...prev, idx])}
                              className={`rounded-xl border-2 border-b-4 px-3 py-1.5 text-sm font-extrabold ${
                                used
                                  ? 'border-slate-200 bg-slate-100 text-transparent select-none'
                                  : 'border-sky-200 bg-white text-slate-800 hover:border-blue-400 cursor-pointer'
                              }`}
                            >
                              {chip}
                            </button>
                          );
                        })}
                      </div>

                      {fixChipsPicked.length > 0 && (
                        <p className="text-xs text-slate-500">
                          Preview: <strong className="text-slate-800">{fixPreview}</strong>
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={
                      fixTypingMode
                        ? fixTypedDraft.trim().length < 2
                        : fixChipsPicked.length === 0
                    }
                    onClick={handleCheckFixRepair}
                    className="btn-fun-primary w-full rounded-xl py-3 text-sm font-extrabold text-white disabled:opacity-40 cursor-pointer"
                  >
                    Check Correction
                  </button>
                </div>
              )}

              {fixStage === 'done' && fixOutcome !== null && (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    fixOutcome === 'correct'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      {fixOutcome === 'correct' ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span>Great job! Your analysis is spot on.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-600" />
                          <span>Review the correction — we will revisit it at the end.</span>
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(currentFix.correctSentence)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white px-2.5 py-1 text-xs font-extrabold text-emerald-800 cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>

                  <p className="text-sm font-extrabold">
                    ✅ Correct Sentence: &ldquo;{currentFix.correctSentence}&rdquo;
                    {currentFix.isAlreadyOk ? ' (Already OK)' : ''}
                  </p>
                  <p className="text-xs leading-relaxed">
                    <InlineFormattedText text={currentFix.explanationId} />
                  </p>
                </div>
              )}

              {fixStage === 'done' && (
                <button
                  type="button"
                  onClick={advanceFix}
                  className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
                >
                  <span>
                    {fixPos === fixQueue.length - 1
                      ? 'Next Step: Nuance & Audio →'
                      : 'Next Sentence →'}
                  </span>
                </button>
              )}
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 4A: PILIH NUANSA KONTEKSTUAL (12+ SOAL MASTERY LOOP)
           ================================================================= */}
        {step === 4 && !inShadowSubstep && currentGap && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-blue-700">
                  <Zap className="h-3.5 w-3.5 text-blue-600" />
                  Nuance Drill {gapPos + 1} / {gapQueue.length}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Missed items repeat at the end until mastered
                </span>
              </div>

              {currentGap.context && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600">
                  📌 Context: {currentGap.context}
                </div>
              )}

              <p className="text-lg sm:text-xl font-extrabold leading-snug text-slate-900">
                {currentGap.sentenceWithBlank}
              </p>

              <div className="grid gap-2.5">
                {currentGap.options.map((opt, idx) => {
                  const isSelected = selectedGapOpt === opt;
                  const isCorrect = opt === currentGap.correctAnswer;

                  let cardCls =
                    'border-sky-100 border-b-sky-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-[#F8FBFF]';
                  let badgeCls = 'bg-sky-50 text-blue-700 border border-sky-200';

                  if (selectedGapOpt !== null) {
                    if (isCorrect) {
                      cardCls =
                        'border-emerald-500 border-b-emerald-600 bg-emerald-50 text-emerald-950';
                      badgeCls = 'bg-emerald-600 text-white';
                    } else if (isSelected) {
                      cardCls = 'border-rose-400 border-b-rose-500 bg-rose-50 text-rose-900';
                      badgeCls = 'bg-rose-500 text-white';
                    }
                  }

                  return (
                    <button
                      key={`${currentGap.id}-${opt}`}
                      type="button"
                      disabled={selectedGapOpt !== null}
                      onClick={() => handleSelectGap(opt)}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-sm sm:text-base font-extrabold transition-all ${cardCls} ${
                        selectedGapOpt === null ? 'cursor-pointer' : ''
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${badgeCls}`}
                      >
                        {OPTION_LETTERS[idx] ?? idx + 1}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedGapOpt !== null && (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    selectedGapOpt === currentGap.correctAnswer
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      {selectedGapOpt === currentGap.correctAnswer ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span>Exactly right!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-600" />
                          <span>Not quite — we will revisit this at the end of the round.</span>
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(
                          currentGap.sentenceWithBlank.replace(
                            '___',
                            currentGap.correctAnswer
                          )
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-extrabold text-blue-700 cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    <strong>Explanation:</strong>{' '}
                    <InlineFormattedText text={currentGap.explanationId} />
                  </p>
                </div>
              )}

              {selectedGapOpt !== null && (
                <button
                  type="button"
                  onClick={advanceGap}
                  className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
                >
                  <span>
                    {gapPos === gapQueue.length - 1
                      ? isExtraDrillMode
                        ? 'Finish Practice Round →'
                        : 'Next: Listen & Shadow →'
                      : 'Next Question →'}
                  </span>
                </button>
              )}
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 4B: DENGAR & UCAPKAN KALIMAT SITUASIONAL (SHADOWING)
           ================================================================= */}
        {step === 4 && inShadowSubstep && currentShadow && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-800">
                  <Mic className="h-3.5 w-3.5" />
                  Listen & Shadow • Sentence {shadowPos + 1} / {unit.shadowItems.length}
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <p className="text-lg sm:text-2xl font-extrabold leading-relaxed text-slate-900">
                  &ldquo;{currentShadow.sentence}&rdquo;
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  💡 <InlineFormattedText text={currentShadow.noteId} />
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentShadow.sentence, false)}
                    className="btn-fun-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Play Normal (1.0x)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentShadow.sentence, true)}
                    className="btn-fun-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold cursor-pointer"
                  >
                    <Turtle className="h-4 w-4" />
                    <span>Play Slow (0.75x)</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  🎙️ Repeat the Sentence Aloud (or Type It):
                </p>
                <SpeechRecorder
                  value={spokenText}
                  onChange={setSpokenText}
                  placeholder="Tap 'Tap to Speak' or type the sentence above..."
                />
                {spokenText.trim().length > 0 && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs font-bold flex items-center justify-between ${
                      speechMatchPct >= 65
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    <span>
                      {speechMatchPct >= 65
                        ? '🎉 Clear and accurate pronunciation!'
                        : '👍 Nice try! Repeat once more for even smoother rhythm.'}
                    </span>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold">
                      Match {speechMatchPct}%
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={shadowPos === 0}
                  onClick={() => {
                    setSpokenText('');
                    setShadowPos((p) => Math.max(0, p - 1));
                  }}
                  className="btn-fun-secondary rounded-xl px-4 py-3 text-xs sm:text-sm font-extrabold disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSpokenText('');
                    if (shadowPos < unit.shadowItems.length - 1) {
                      setShadowPos((p) => p + 1);
                    } else {
                      setStep(5);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="btn-fun-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
                >
                  <span>
                    {shadowPos === unit.shadowItems.length - 1
                      ? 'Complete This Unit 🎉'
                      : 'Next Sentence →'}
                  </span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            COMPLETION SCREEN
           ================================================================= */}
        {step === 5 && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-6 sm:p-8 text-center space-y-6">
              <div className="flex flex-col items-center gap-3">
                <CoachMascot mood="celebrating" size="lg" />

                <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
                  {savingProgress
                    ? 'Saving your progress...'
                    : `✓ Unit ${unit.unitNumber} Completed • ${Math.max(1, savedRounds)}x Practised`}
                </span>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Well Done! You Completed Unit {unit.unitNumber}: {unit.titleEn}
                </h1>
                <p className="max-w-lg text-xs sm:text-sm text-slate-600 leading-relaxed">
                  You worked through every situation, error check, and nuance drill in this unit.
                  Try another fresh practice round or jump to any unit next!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <p className="text-xl font-extrabold text-emerald-700">✓ Mastered</p>
                  <p className="text-[11px] font-bold text-emerald-800">All Items Completed</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xl font-extrabold text-blue-700">
                    {Math.max(1, savedRounds)}x
                  </p>
                  <p className="text-[11px] font-bold text-slate-600">Rounds on This Unit</p>
                </div>
              </div>

              <div className="space-y-3 max-w-lg mx-auto pt-2">
                <button
                  type="button"
                  disabled={loadingExtraBatch}
                  onClick={handleStartExtraDrillRound}
                  className="btn-fun-secondary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-5 text-sm font-extrabold cursor-pointer"
                >
                  {loadingExtraBatch ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Preparing a Fresh Round...</span>
                    </>
                  ) : (
                    <>
                      <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
                      <span>
                        Practise a Fresh Round (Round #{Math.max(1, savedRounds) + 1})
                      </span>
                    </>
                  )}
                </button>

                {unit.unitNumber < 145 && (
                  <Link
                    href={`/grammar-in-use/${unit.unitNumber + 1}`}
                    className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-5 text-sm sm:text-base font-extrabold text-white"
                  >
                    <span>
                      Continue to Unit {unit.unitNumber + 1}
                      {nextUnitTitle ? `: ${nextUnitTitle}` : ''}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <Link
                  href="/grammar-in-use"
                  className="inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-extrabold text-slate-500 hover:text-blue-700"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Back to All 145 Units</span>
                </Link>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
