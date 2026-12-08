'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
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
  BasicEnglishChapterBundle,
  BasicSentenceBuilderItem,
  BasicSpeedDrillItem,
} from '@/lib/curriculum/basic-english-curriculum';
import type { BasicChapterProgress } from '@/types/domain';

interface BasicEnglishPlayerProps {
  chapter: BasicEnglishChapterBundle;
  nextChapterTitle: string | null;
  initialProgress: BasicChapterProgress | null;
}

type StepNumber = 1 | 2 | 3 | 4 | 5 | 6;

const STEP_LABELS: Array<{ num: 1 | 2 | 3 | 4 | 5; short: string }> = [
  { num: 1, short: '1. 2D Pattern' },
  { num: 2, short: '2. Vocabulary' },
  { num: 3, short: '3. Build Sentences' },
  { num: 4, short: '4. Speed Drill' },
  { num: 5, short: '5. Speak Lab' },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function normalizeSentenceForCheck(raw: string): string {
  return raw
    .replace(/[’‘`]/g, "'")
    .replace(/\s+([.?!,;:])/g, '$1')
    .replace(/[.?!]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function joinChipsToSentence(chips: string[]): string {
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

export function BasicEnglishPlayer({
  chapter,
  nextChapterTitle,
  initialProgress,
}: BasicEnglishPlayerProps) {
  const [step, setStep] = useState<StepNumber>(1);
  const [roundSeed, setRoundSeed] = useState(0);
  const [isExtraDrillMode, setIsExtraDrillMode] = useState(false);
  const [slowAudio, setSlowAudio] = useState(false);

  // Audio state & cache (bebas memory leak)
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const startTimeRef = useRef<number>(0);
  const [loadingAudioText, setLoadingAudioText] = useState<string | null>(null);

  // Step 1: Warm-up check
  const [warmupSelected, setWarmupSelected] = useState<string | null>(null);

  // Step 2: Vocab mini-check (3 kata)
  const vocabQuizItems = useMemo(() => chapter.vocab.slice(0, 3), [chapter.vocab]);
  const [vocabAnswers, setVocabAnswers] = useState<Record<number, string>>({});

  // Step 3: Sentence Builder Queue (10 soal + re-queue bila keliru)
  const [builderQueue, setBuilderQueue] = useState<BasicSentenceBuilderItem[]>(
    chapter.sentenceBuilders
  );
  const [builderPos, setBuilderPos] = useState(0);
  const [pickedChipIndices, setPickedChipIndices] = useState<number[]>([]);
  const [typingMode, setTypingMode] = useState(false);
  const [typedDraft, setTypedDraft] = useState('');
  const [builderResult, setBuilderResult] = useState<'correct' | 'wrong' | null>(null);
  const seenBuilderIdsRef = useRef<Set<string>>(new Set());

  // Step 4: Speed Drill Queue (16 soal + Mastery Loop 100%)
  const [drillQueue, setDrillQueue] = useState<BasicSpeedDrillItem[]>(chapter.speedDrills);
  const [drillPos, setDrillPos] = useState(0);
  const [selectedDrillOption, setSelectedDrillOption] = useState<string | null>(null);
  const seenDrillIdsRef = useRef<Set<string>>(new Set());

  // Missed items untuk dikirim ke Spaced Repetition
  const missedItemsRef = useRef<
    Array<{ prompt: string; correctAnswer: string; explanation: string }>
  >([]);

  // Step 5: Pronunciation Lab (4 kalimat)
  const [pronPos, setPronPos] = useState(0);
  const [spokenText, setSpokenText] = useState('');

  // Step 6: Save completion state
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

      const key = `claire|${clean}`;
      let blobUrl = audioCacheRef.current.get(key) ?? null;

      if (!blobUrl) {
        setLoadingAudioText(clean);
        try {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'synthesize',
              character: 'claire',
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
        u.lang = 'en-US';
        u.rate = useSlow ? 0.75 : 0.95;
        window.speechSynthesis.speak(u);
      }
    },
    [slowAudio]
  );

  // Simpan progres otomatis saat menyentuh Step 6
  useEffect(() => {
    if (step !== 6 || savedThisRunRef.current) return;
    savedThisRunRef.current = true;
    playCelebrateSound();
    launchConfetti();

    const elapsedMin = Math.max(
      4,
      Math.min(60, Math.round((Date.now() - startTimeRef.current) / 60000) || 10)
    );

    setSavingProgress(true);
    fetch('/api/basic-english/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chapterNumber: chapter.chapterNumber,
        masteredVocab: chapter.vocab.length,
        isExtraDrill: isExtraDrillMode,
        durationMinutes: elapsedMin,
        missedItems: missedItemsRef.current.slice(0, 6),
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.chapterProgress?.roundsCompleted) {
          setSavedRounds(data.chapterProgress.roundsCompleted);
        } else {
          setSavedRounds((r) => r + 1);
        }
      })
      .catch(() => {})
      .finally(() => setSavingProgress(false));
  }, [
    step,
    chapter.chapterNumber,
    chapter.vocab.length,
    isExtraDrillMode,
  ]);

  async function handleStartExtraDrillRound() {
    const nextSeed = roundSeed + 1;
    setLoadingExtraBatch(true);
    try {
      const res = await fetch('/api/basic-english/extra-drill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapterNumber: chapter.chapterNumber,
          roundSeed: nextSeed,
        }),
      });
      const data = await res.json();
      if (res.ok && data.speedDrills && data.sentenceBuilders) {
        setRoundSeed(nextSeed);
        setIsExtraDrillMode(true);
        savedThisRunRef.current = false;
        startTimeRef.current = Date.now();
        seenBuilderIdsRef.current.clear();
        seenDrillIdsRef.current.clear();
        missedItemsRef.current = [];

        setBuilderQueue(data.sentenceBuilders);
        setBuilderPos(0);
        setPickedChipIndices([]);
        setTypedDraft('');
        setBuilderResult(null);

        setDrillQueue(data.speedDrills);
        setDrillPos(0);
        setSelectedDrillOption(null);

        setStep(3);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setLoadingExtraBatch(false);
    }
  }

  const currentBuilder = builderQueue[builderPos];
  const currentDrill = drillQueue[drillPos];
  const currentPron = chapter.pronunciationLab.items[pronPos];

  function handleCheckBuilder() {
    if (!currentBuilder || builderResult !== null) return;
    const candidate = typingMode
      ? typedDraft
      : joinChipsToSentence(pickedChipIndices.map((idx) => currentBuilder.wordChips[idx]));

    const normUser = normalizeSentenceForCheck(candidate);
    const validTargets = [
      currentBuilder.targetSentence,
      ...currentBuilder.acceptedVariants,
    ].map(normalizeSentenceForCheck);

    const isRight = validTargets.includes(normUser);
    const firstTime = !seenBuilderIdsRef.current.has(currentBuilder.id);
    seenBuilderIdsRef.current.add(currentBuilder.id);

    playChime(isRight);
    setBuilderResult(isRight ? 'correct' : 'wrong');

    if (!isRight) {
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: `${currentBuilder.instructionId} (${currentBuilder.sourcePrompt})`,
          correctAnswer: currentBuilder.targetSentence,
          explanation: currentBuilder.explanationId,
        });
      }
      // Re-queue ke belakang agar murid benar-benar menyusun ulang sampai tepat!
      setBuilderQueue((q) => [...q, currentBuilder]);
    }
  }

  function advanceBuilder() {
    setPickedChipIndices([]);
    setTypedDraft('');
    setBuilderResult(null);
    if (builderPos < builderQueue.length - 1) {
      setBuilderPos((p) => p + 1);
    } else {
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSelectDrill(option: string) {
    if (!currentDrill || selectedDrillOption !== null) return;
    setSelectedDrillOption(option);

    const isRight = option === currentDrill.correctAnswer;
    const firstTime = !seenDrillIdsRef.current.has(currentDrill.id);
    seenDrillIdsRef.current.add(currentDrill.id);

    playChime(isRight);

    if (!isRight) {
      if (firstTime) {
        missedItemsRef.current.push({
          prompt: currentDrill.prompt,
          correctAnswer: currentDrill.correctAnswer,
          explanation: currentDrill.explanationId,
        });
      }
      // Mastery Loop: wajib antre lagi di akhir sampai 100% terjawab benar!
      setDrillQueue((q) => [...q, currentDrill]);
    }
  }

  function advanceDrill() {
    setSelectedDrillOption(null);
    if (drillPos < drillQueue.length - 1) {
      setDrillPos((p) => p + 1);
    } else {
      setStep(isExtraDrillMode ? 6 : 5);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Persentase progress keseluruhan di header
  const overallPct = useMemo(() => {
    if (step === 1) return warmupSelected ? 18 : 8;
    if (step === 2) return 32;
    if (step === 3) {
      return 35 + Math.round(((builderPos + 1) / Math.max(1, builderQueue.length)) * 25);
    }
    if (step === 4) {
      return 60 + Math.round(((drillPos + 1) / Math.max(1, drillQueue.length)) * 28);
    }
    if (step === 5) {
      return (
        88 +
        Math.round(
          ((pronPos + 1) / Math.max(1, chapter.pronunciationLab.items.length)) * 10
        )
      );
    }
    return 100;
  }, [
    step,
    warmupSelected,
    builderPos,
    builderQueue.length,
    drillPos,
    drillQueue.length,
    pronPos,
    chapter.pronunciationLab.items.length,
  ]);

  const assembledPreview = currentBuilder
    ? joinChipsToSentence(pickedChipIndices.map((i) => currentBuilder.wordChips[i]))
    : '';

  const speechMatchPct = currentPron
    ? computeSpeechMatchPct(currentPron.sentence, spokenText)
    : 0;

  return (
    <div className="min-h-screen bg-[#F4F8FF] pb-16">
      {/* HEADER MODE FOKUS TENANG */}
      <header className="sticky top-0 z-30 border-b border-sky-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/basic-english"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-slate-600 hover:border-blue-400 hover:text-blue-700"
            >
              <X className="h-4 w-4" />
              <span>All 64 Chapters</span>
            </Link>

            <div className="text-center min-w-0">
              <p className="truncate text-xs sm:text-sm font-extrabold text-slate-900">
                Chapter {chapter.chapterNumber}/64 • {chapter.titleEn}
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

          {/* Progress Bar Halus */}
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>

          {/* Navigasi 5 Langkah */}
          {step <= 5 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {STEP_LABELS.map((item) => {
                const isCurrent = step === item.num;
                const isPassed = step > item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setStep(item.num)}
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
            LANGKAH 1: PAPAN ANIMASI 2D INTERAKTIF & TABEL RUMUS
           ================================================================= */}
        {step === 1 && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Langkah 1 dari 5 • Pahami Pola & Animasi 2D
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {chapter.titleId}
                </h1>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {chapter.titleEn}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                <InlineFormattedText text={chapter.summaryId} />
              </p>

              {/* Papan Animasi Balok 2D */}
              <WordBlockAnimator2D
                spec={chapter.motionSpec}
                onPlayAudio={(s) => speakEnglish(s)}
                loadingAudio={loadingAudioText !== null}
              />

              {/* Aturan Inti */}
              <div className="rounded-2xl bg-[#F8FBFF] border border-sky-100 p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  📌 Aturan Kunci Bab Ini:
                </p>
                <ul className="space-y-2">
                  {chapter.coreRulesId.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        <InlineFormattedText text={rule} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tabel Rumus Ringkas + Suara */}
              <div className="overflow-hidden rounded-2xl border border-sky-200">
                <div className="bg-sky-50 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-blue-800">
                  Tabel Pola & Contoh Langsung
                </div>
                <div className="divide-y divide-sky-100 bg-white">
                  {chapter.formulaRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-blue-600 px-2 py-0.5 text-xs font-extrabold text-white">
                            {row.subject}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold text-blue-900">
                            {row.verbForm}
                          </span>
                          {row.contraction && row.contraction !== '-' && (
                            <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                              Singkat: {row.contraction}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800">
                          &ldquo;{row.example}&rdquo;{' '}
                          <span className="text-xs font-normal text-slate-500">
                            — {row.meaningId}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakEnglish(row.example)}
                        className="self-start sm:self-center shrink-0 inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-[#F8FBFF] px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
                      >
                        {loadingAudioText === row.example ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                        <span>Dengar</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Jebakan Khas Indonesia */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span>Waspadai Jebakan Umum</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-xs font-bold text-rose-700 line-through">
                    ❌ {chapter.indonesianPitfall.wrong}
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-emerald-800">
                    ✅ {chapter.indonesianPitfall.right}
                  </div>
                </div>
                <p className="text-xs text-slate-700">
                  <strong>Alasan:</strong> {chapter.indonesianPitfall.why}
                </p>
              </div>

              {/* Cek Pemahaman Kilat Sebelum Lanjut */}
              <div className="rounded-2xl border-2 border-sky-200 bg-white p-4 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  ⚡ Cek Cepat Sebelum Masuk Latihan:
                </p>
                <p className="text-sm sm:text-base font-extrabold text-slate-900">
                  {chapter.warmupCheck.question}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {chapter.warmupCheck.options.map((opt) => {
                    const isPicked = warmupSelected === opt;
                    const isCorrect = opt === chapter.warmupCheck.correctAnswer;
                    let cls =
                      'border-sky-200 bg-[#F8FBFF] text-slate-800 hover:border-blue-500';
                    if (warmupSelected !== null) {
                      if (isCorrect) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                      } else if (isPicked) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-800 line-through';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setWarmupSelected(opt);
                          playChime(isCorrect);
                        }}
                        className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {warmupSelected && (
                  <p className="text-xs font-semibold text-slate-600">
                    💡 <InlineFormattedText text={chapter.warmupCheck.whyId} />
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep(2);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
              >
                <span>Lanjut ke Langkah 2: Kosakata Bab Ini</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 2: PEMANASAN 12 KOSAKATA BAB INI + AUDIO
           ================================================================= */}
        {step === 2 && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-700">
                    Langkah 2 dari 5 • Bekal Kosakata
                  </span>
                  <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900">
                    Kosakata yang Dipakai di Latihan Bab {chapter.chapterNumber}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Klik tombol suara untuk mendengar pelafalan aslinya sebelum mulai menyusun kalimat.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {chapter.vocab.map((v, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-sky-100 bg-[#F8FBFF] p-3.5"
                  >
                    <div className="min-w-0 space-y-1">
                      <span className="inline-block rounded-md bg-white border border-sky-200 px-2 py-0.5 text-[10px] font-extrabold text-blue-700">
                        {v.category}
                      </span>
                      <p className="text-sm sm:text-base font-extrabold text-slate-900">
                        {v.english}
                      </p>
                      <p className="text-xs font-bold text-emerald-700">🇮🇩 {v.meaningId}</p>
                      <p className="text-[11px] text-slate-500 italic">&ldquo;{v.exampleEn}&rdquo;</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => speakEnglish(v.exampleEn)}
                      title="Dengar contoh kalimat"
                      className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-white text-blue-700 hover:bg-sky-50 cursor-pointer"
                    >
                      {loadingAudioText === v.exampleEn ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {/* Pemanasan Cocokkan Makna 3 Kata */}
              <div className="rounded-2xl border-2 border-sky-200 bg-white p-4 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  🎯 Pemanasan Kilat — Pilih Arti yang Tepat:
                </p>
                <div className="space-y-3">
                  {vocabQuizItems.map((vq, qIdx) => {
                    const opts = [
                      vq.meaningId,
                      chapter.vocab[(qIdx + 4) % chapter.vocab.length]?.meaningId ?? 'berjalan',
                      chapter.vocab[(qIdx + 7) % chapter.vocab.length]?.meaningId ?? 'kantor',
                    ];
                    const chosen = vocabAnswers[qIdx];
                    return (
                      <div
                        key={qIdx}
                        className="rounded-xl bg-[#F8FBFF] border border-sky-100 p-3 space-y-2"
                      >
                        <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                          Apa arti <span className="text-blue-700">&ldquo;{vq.english}&rdquo;</span>?
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {opts.map((o) => {
                            const isSelected = chosen === o;
                            const isRight = o === vq.meaningId;
                            let c =
                              'border-sky-200 bg-white text-slate-700 hover:border-blue-400';
                            if (chosen) {
                              if (isRight) c = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                              else if (isSelected)
                                c = 'border-rose-400 bg-rose-50 text-rose-800 line-through';
                            }
                            return (
                              <button
                                key={o}
                                type="button"
                                onClick={() => {
                                  setVocabAnswers((prev) => ({ ...prev, [qIdx]: o }));
                                  playChime(isRight);
                                }}
                                className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${c}`}
                              >
                                {o}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-fun-secondary inline-flex items-center gap-1.5 rounded-2xl px-4 py-3 text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Rumus 2D</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep(3);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-fun-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
                >
                  <span>Mulai Latihan 1: Susun Kalimat (10 Soal)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 3: LATIHAN 1 — SUSUN & UBAH KALIMAT UTUH (10 SOAL)
           ================================================================= */}
        {step === 3 && currentBuilder && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-extrabold text-indigo-700">
                    <Layers className="inline h-3.5 w-3.5 mr-1" />
                    Susun Kalimat {builderPos + 1} / {builderQueue.length}
                  </span>
                  {builderPos >= (isExtraDrillMode ? 6 : chapter.sentenceBuilders.length) && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
                      🔁 Perbaikan Sampai Tepat
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTypingMode((m) => !m);
                    setBuilderResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-[#F8FBFF] px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
                >
                  <Keyboard className="h-3.5 w-3.5" />
                  <span>{typingMode ? 'Pakai Balok Kata' : 'Ketik Manual'}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  {currentBuilder.instructionId}
                </p>
                <div className="rounded-2xl border border-sky-200 bg-[#F8FBFF] px-4 py-3 text-sm sm:text-base font-extrabold text-slate-900">
                  🇮🇩 {currentBuilder.sourcePrompt}
                </div>
              </div>

              {typingMode ? (
                <input
                  type="text"
                  disabled={builderResult !== null}
                  value={typedDraft}
                  onChange={(e) => setTypedDraft(e.target.value)}
                  placeholder="Ketik kalimat Bahasa Inggris lengkap di sini..."
                  className="w-full rounded-2xl border-2 border-sky-200 bg-white px-4 py-3.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              ) : (
                <div className="space-y-4">
                  {/* Kotak Hasil Susunan */}
                  <div className="min-h-[68px] rounded-2xl border-2 border-dashed border-sky-300 bg-[#F8FBFF] p-3.5 flex flex-wrap items-center gap-2">
                    {pickedChipIndices.length === 0 ? (
                      <span className="text-xs font-semibold text-slate-400">
                        Ketuk kata-kata di bawah secara berurutan untuk menyusun kalimat...
                      </span>
                    ) : (
                      pickedChipIndices.map((chipIdx, orderPos) => (
                        <button
                          key={`picked-${chipIdx}-${orderPos}`}
                          type="button"
                          disabled={builderResult !== null}
                          onClick={() =>
                            setPickedChipIndices((prev) =>
                              prev.filter((_, idx) => idx !== orderPos)
                            )
                          }
                          className="rounded-xl border-2 border-b-4 border-blue-700 bg-blue-600 px-3 py-1.5 text-sm font-extrabold text-white cursor-pointer"
                        >
                          {currentBuilder.wordChips[chipIdx]}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Bank Kata Tersedia */}
                  <div className="flex flex-wrap items-center gap-2">
                    {currentBuilder.wordChips.map((chip, idx) => {
                      const used = pickedChipIndices.includes(idx);
                      return (
                        <button
                          key={`pool-${idx}-${chip}`}
                          type="button"
                          disabled={used || builderResult !== null}
                          onClick={() => setPickedChipIndices((prev) => [...prev, idx])}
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

                  {pickedChipIndices.length > 0 && builderResult === null && (
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        Pratinjau: <strong className="text-slate-800">{assembledPreview}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setPickedChipIndices([])}
                        className="inline-flex items-center gap-1 font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Ulangi Susunan
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Feedback Instan */}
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
                          <span>Sempurna! Susunan Kalimatmu Tepat</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-600" />
                          <span>Belum Pas — Soal Ini Akan Muncul Lagi di Akhir Bab</span>
                        </>
                      )}
                    </p>

                    <button
                      type="button"
                      onClick={() => speakEnglish(currentBuilder.targetSentence)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-1 text-xs font-extrabold text-emerald-800 cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Dengar Kalimat</span>
                    </button>
                  </div>

                  <p className="text-sm font-extrabold">
                    ✅ Jawaban Tepat: &ldquo;{currentBuilder.targetSentence}&rdquo;
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">
                    <InlineFormattedText text={currentBuilder.explanationId} />
                  </p>
                </div>
              )}

              {/* Tombol Periksa / Lanjut */}
              <div className="pt-1">
                {builderResult === null ? (
                  <button
                    type="button"
                    disabled={
                      typingMode ? typedDraft.trim().length < 2 : pickedChipIndices.length === 0
                    }
                    onClick={handleCheckBuilder}
                    className="btn-fun-primary w-full rounded-2xl py-3.5 text-sm sm:text-base font-extrabold text-white disabled:opacity-40 cursor-pointer"
                  >
                    Periksa Susunan Kalimat
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={advanceBuilder}
                    className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
                  >
                    <span>
                      {builderPos === builderQueue.length - 1
                        ? 'Lanjut ke Langkah 4: Speed Drill Cepat →'
                        : 'Kalimat Berikutnya →'}
                    </span>
                  </button>
                )}
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 4: LATIHAN 2 — SPEED DRILL REFLEKS CEPAT (16+ SOAL)
           ================================================================= */}
        {step === 4 && currentDrill && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-extrabold text-amber-800">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  Speed Drill {drillPos + 1} / {drillQueue.length}
                </span>

                {drillPos >= (isExtraDrillMode ? 15 : chapter.speedDrills.length) ? (
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">
                    🔁 Putaran Perbaikan Wajib 100% Benar
                  </span>
                ) : (
                  <span className="text-xs font-bold text-slate-400">
                    Salah = otomatis diulang di akhir
                  </span>
                )}
              </div>

              <p className="text-lg sm:text-xl font-extrabold leading-snug text-slate-900">
                {currentDrill.prompt}
              </p>

              <div className="grid gap-2.5">
                {currentDrill.options.map((opt, idx) => {
                  const isSelected = selectedDrillOption === opt;
                  const isCorrect = opt === currentDrill.correctAnswer;

                  let cardCls =
                    'border-sky-100 border-b-sky-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-[#F8FBFF]';
                  let badgeCls = 'bg-sky-50 text-blue-700 border border-sky-200';

                  if (selectedDrillOption !== null) {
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
                      key={`${currentDrill.id}-${opt}`}
                      type="button"
                      disabled={selectedDrillOption !== null}
                      onClick={() => handleSelectDrill(opt)}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-sm sm:text-base font-extrabold transition-all ${cardCls} ${
                        selectedDrillOption === null ? 'cursor-pointer' : ''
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

              {selectedDrillOption !== null && (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    selectedDrillOption === currentDrill.correctAnswer
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      {selectedDrillOption === currentDrill.correctAnswer ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span>Tepat Sekali!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-600" />
                          <span>Kurang Tepat — Kita Ulangi Nanti Sampai Hafal</span>
                        </>
                      )}
                    </p>

                    {currentDrill.prompt.includes('___') && (
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(
                            currentDrill.prompt
                              .replace('___', currentDrill.correctAnswer)
                              .replace(/\s*\(.*?\)\s*/g, '')
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-2.5 py-1 text-xs font-extrabold text-blue-700 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Dengar</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed">
                    <strong>Pembahasan:</strong>{' '}
                    <InlineFormattedText text={currentDrill.explanationId} />
                  </p>
                </div>
              )}

              {selectedDrillOption !== null && (
                <button
                  type="button"
                  onClick={advanceDrill}
                  className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm sm:text-base font-extrabold text-white cursor-pointer"
                >
                  <span>
                    {drillPos === drillQueue.length - 1
                      ? isExtraDrillMode
                        ? 'Lihat Hasil Putaran Tambahan →'
                        : 'Lanjut ke Langkah 5: Lab Pengucapan →'
                      : 'Soal Berikutnya →'}
                  </span>
                </button>
              )}
            </section>
          </div>
        )}

        {/* =================================================================
            LANGKAH 5: LAB PENGUCAPAN LISTEN & REPEAT (P.1–P.50)
           ================================================================= */}
        {step === 5 && currentPron && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-extrabold text-rose-700">
                  <Mic className="h-3.5 w-3.5" />
                  Langkah 5 dari 5 • Lab Pengucapan {chapter.pronunciationLab.code}
                </span>
                <span className="text-xs font-extrabold text-slate-500">
                  Kalimat {pronPos + 1} / {chapter.pronunciationLab.items.length}
                </span>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {chapter.pronunciationLab.focusTitle}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  💡 <InlineFormattedText text={chapter.pronunciationLab.ruleNoteId} />
                </p>
              </div>

              {/* Kartu Kalimat Target */}
              <div className="rounded-3xl border-2 border-sky-200 bg-gradient-to-b from-white to-[#F8FBFF] p-5 space-y-4">
                <p className="text-lg sm:text-2xl font-extrabold leading-relaxed text-slate-900">
                  {currentPron.sentence.split(/\s+/).map((word, idx) => {
                    const cleanW = word.replace(/[.,?!]/g, '');
                    const isFocus = currentPron.focusWords.some(
                      (fw) => fw.toLowerCase() === cleanW.toLowerCase()
                    );
                    return (
                      <span
                        key={idx}
                        className={
                          isFocus
                            ? 'underline decoration-blue-500 decoration-3 underline-offset-4 text-blue-700 mr-1.5'
                            : 'mr-1.5'
                        }
                      >
                        {word}
                      </span>
                    );
                  })}
                </p>

                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  🇮🇩 {currentPron.meaningId}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentPron.sentence, false)}
                    className="btn-fun-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Putar Suara Asli (1.0x)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakEnglish(currentPron.sentence, true)}
                    className="btn-fun-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold cursor-pointer"
                  >
                    <Turtle className="h-4 w-4" />
                    <span>Putar Pelan (0.75x)</span>
                  </button>
                </div>
              </div>

              {/* Perekam Suara Murid */}
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  🎙️ Tirukan Kalimat di Atas dengan Lantang:
                </p>
                <SpeechRecorder
                  value={spokenText}
                  onChange={setSpokenText}
                  placeholder="Klik 'Tap untuk Mulai Bicara', ucapkan kalimat Bahasa Inggris di atas, atau ketik ulang untuk melatih memori..."
                />

                {spokenText.trim().length > 0 && (
                  <div
                    className={`rounded-2xl border p-3.5 text-xs font-bold flex items-center justify-between ${
                      speechMatchPct >= 65
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    <span>
                      {speechMatchPct >= 65
                        ? '🎉 Pengucapanmu terdengar sangat jelas dan akurat!'
                        : '👍 Bagus! Coba ulangi sekali lagi agar kata yang bergaris bawah makin jelas.'}
                    </span>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold">
                      Kecocokan {speechMatchPct}%
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={pronPos === 0}
                  onClick={() => {
                    setSpokenText('');
                    setPronPos((p) => Math.max(0, p - 1));
                  }}
                  className="btn-fun-secondary rounded-2xl px-4 py-3 text-xs sm:text-sm font-extrabold disabled:opacity-40 cursor-pointer"
                >
                  Sebelumnya
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSpokenText('');
                    if (pronPos < chapter.pronunciationLab.items.length - 1) {
                      setPronPos((p) => p + 1);
                    } else {
                      setStep(6);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="btn-fun-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
                >
                  <span>
                    {pronPos === chapter.pronunciationLab.items.length - 1
                      ? 'Selesaikan Bab Ini 🎉'
                      : 'Kalimat Berikutnya →'}
                  </span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            LAYAR TAMAT BAB + TOMBOL TAMBAH 15 SOAL BARU TANPA BATAS
           ================================================================= */}
        {step === 6 && (
          <div className="space-y-6 animate-pop-in">
            <section className="card-elevated p-6 sm:p-8 text-center space-y-6">
              <div className="flex flex-col items-center gap-3">
                <CoachMascot mood="celebrating" size="lg" />

                <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
                  {savingProgress
                    ? 'Menyimpan progresmu...'
                    : `✓ Bab ${chapter.chapterNumber} Tuntas • Total ${Math.max(1, savedRounds)}x Putaran`}
                </span>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Mantap! Kamu Menuntaskan {chapter.titleId}
                </h1>
                <p className="max-w-lg text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Semua susunan kalimat dan soal latihan yang sempat meleset sudah kamu perbaiki
                  sampai tuntas. Kamu bebas mengulang bab ini dengan variasi soal baru atau lanjut
                  ke bab berikutnya!
                </p>
              </div>

              {/* Ringkasan Ketuntasan Tanpa Skor */}
              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <p className="text-xl font-extrabold text-emerald-700">✓ Tuntas</p>
                  <p className="text-[11px] font-bold text-emerald-800">Semua Soal Dikuasai</p>
                </div>
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
                  <p className="text-xl font-extrabold text-amber-700">
                    {Math.max(1, savedRounds)}x
                  </p>
                  <p className="text-[11px] font-bold text-amber-800">Putaran Bab Ini</p>
                </div>
              </div>

              {/* Aksi Utama: Latih Soal Baru di Bab Sama vs Lanjut Bab Berikutnya */}
              <div className="space-y-3 max-w-lg mx-auto pt-2">
                <button
                  type="button"
                  disabled={loadingExtraBatch}
                  onClick={handleStartExtraDrillRound}
                  className="btn-fun-secondary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 px-5 text-sm font-extrabold cursor-pointer"
                >
                  {loadingExtraBatch ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Menyiapkan Variasi Kalimat Baru...</span>
                    </>
                  ) : (
                    <>
                      <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
                      <span>
                        Latih Lagi Bab Ini dengan 21 Soal Baru (Putaran Ke-{Math.max(1, savedRounds) + 1})
                      </span>
                    </>
                  )}
                </button>

                {chapter.chapterNumber < 64 && (
                  <Link
                    href={`/basic-english/${chapter.chapterNumber + 1}`}
                    className="btn-fun-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 px-5 text-sm sm:text-base font-extrabold text-white"
                  >
                    <span>
                      Lanjut ke Bab {chapter.chapterNumber + 1}
                      {nextChapterTitle ? `: ${nextChapterTitle}` : ''}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <Link
                  href="/basic-english"
                  className="inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-extrabold text-slate-500 hover:text-blue-700"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Kembali ke Peta 64 Bab Basic English</span>
                </Link>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
