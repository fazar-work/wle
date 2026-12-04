import type { GrammarMotionSpec, MotionToken } from '@/components/video/MotionBoard2D';
import { GIU_SECTIONS, getGiuUnitMeta } from './meta';
import { getGiuRawUnitContent } from './data-registry';
import type { GiuContrast, GiuPoint } from './types';

export interface GiuBuilderExercise {
  id: string;
  situation: string;
  targetSentence: string;
  acceptedVariants: string[];
  wordChips: string[];
}

export interface GiuFixExercise {
  id: string;
  shownSentence: string;
  correctSentence: string;
  acceptedVariants: string[];
  isAlreadyOk: boolean;
  wordChips: string[];
  explanationId: string;
}

export interface GiuGapExercise {
  id: string;
  context?: string;
  sentenceWithBlank: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
}

export interface GiuShadowItem {
  sentence: string;
  noteId: string;
}

export interface GrammarInUseUnitBundle {
  unitNumber: number;
  sectionNumber: number;
  sectionTitleEn: string;
  sectionTitleId: string;
  titleEn: string;
  titleId: string;
  summaryId: string;
  points: GiuPoint[];
  contrast: GiuContrast;
  pitfall: { wrong: string; right: string; whyId: string };
  motionSpec: GrammarMotionSpec;
  situationalBuilders: GiuBuilderExercise[];
  sentenceFixes: GiuFixExercise[];
  nuanceGaps: GiuGapExercise[];
  shadowItems: GiuShadowItem[];
}

function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function tokenizeSentenceToChips(sentence: string, seed: number): string[] {
  const clean = sentence.trim().replace(/\s+/g, ' ');
  const trailingPunct = clean.match(/([.?!])$/);
  const body = trailingPunct ? clean.slice(0, -1).trim() : clean;
  const words = body.split(' ').filter(Boolean);
  const shuffled = seededShuffle(words, seed);
  // Pastikan urutan acak tidak kebetulan identik bila jumlah kata >= 3
  if (
    words.length >= 3 &&
    shuffled.every((w, idx) => w === words[idx])
  ) {
    const swapped = [...shuffled];
    const tmp = swapped[0];
    swapped[0] = swapped[1];
    swapped[1] = tmp;
    return trailingPunct ? [...swapped, trailingPunct[1]] : swapped;
  }
  return trailingPunct ? [...shuffled, trailingPunct[1]] : shuffled;
}

const CONTRACTION_PAIRS: Array<[RegExp, string]> = [
  [/\bI'm\b/gi, 'I am'],
  [/\byou're\b/gi, 'you are'],
  [/\bwe're\b/gi, 'we are'],
  [/\bthey're\b/gi, 'they are'],
  [/\bhe's got\b/gi, 'he has got'],
  [/\bshe's got\b/gi, 'she has got'],
  [/\bhe's been\b/gi, 'he has been'],
  [/\bshe's been\b/gi, 'she has been'],
  [/\bit's been\b/gi, 'it has been'],
  [/\bI've\b/gi, 'I have'],
  [/\byou've\b/gi, 'you have'],
  [/\bwe've\b/gi, 'we have'],
  [/\bthey've\b/gi, 'they have'],
  [/\bI'd\b/gi, 'I would'],
  [/\bI'll\b/gi, 'I will'],
  [/\byou'll\b/gi, 'you will'],
  [/\bwe'll\b/gi, 'we will'],
  [/\bthey'll\b/gi, 'they will'],
  [/\bshe'll\b/gi, 'she will'],
  [/\bhe'll\b/gi, 'he will'],
  [/\bit'll\b/gi, 'it will'],
  [/\bdon't\b/gi, 'do not'],
  [/\bdoesn't\b/gi, 'does not'],
  [/\bdidn't\b/gi, 'did not'],
  [/\bisn't\b/gi, 'is not'],
  [/\baren't\b/gi, 'are not'],
  [/\bwasn't\b/gi, 'was not'],
  [/\bweren't\b/gi, 'were not'],
  [/\bhaven't\b/gi, 'have not'],
  [/\bhasn't\b/gi, 'has not'],
  [/\bhadn't\b/gi, 'had not'],
  [/\bwon't\b/gi, 'will not'],
  [/\bwouldn't\b/gi, 'would not'],
  [/\bcan't\b/gi, 'cannot'],
  [/\bcouldn't\b/gi, 'could not'],
  [/\bshouldn't\b/gi, 'should not'],
  [/\bmustn't\b/gi, 'must not'],
  [/\bneedn't\b/gi, 'need not'],
];

function expandAcceptedVariants(target: string, explicit?: string[]): string[] {
  const set = new Set<string>(explicit ?? []);
  let expanded = target;
  for (const [pattern, full] of CONTRACTION_PAIRS) {
    expanded = expanded.replace(pattern, full);
  }
  if (expanded !== target) {
    set.add(expanded);
  }
  return Array.from(set);
}

const AUX_WORDS = new Set([
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did',
  'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must',
]);

const PREP_WORDS = new Set([
  'in', 'on', 'at', 'to', 'for', 'since', 'from', 'with', 'by', 'about',
  'of', 'into', 'out', 'up', 'down', 'off', 'away', 'back', 'during', 'while', 'until',
  'although', 'despite', 'unless', 'if', 'when', 'who', 'which', 'that', 'whose', 'where',
]);

function sentenceToMotionTokens(sentence: string, highlightTone: MotionToken['tone']): MotionToken[] {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  return words.map((w, idx) => {
    const clean = w.toLowerCase().replace(/[^a-z']/g, '');
    if (clean.includes("n't") || clean === 'not' || clean === 'never') {
      return { text: w, tone: 'neg', role: 'Negative' };
    }
    if (AUX_WORDS.has(clean) || clean.includes("'ve") || clean.includes("'ll") || clean.includes("'d")) {
      return { text: w, tone: 'aux', role: 'Auxiliary / Form' };
    }
    if (PREP_WORDS.has(clean)) {
      return { text: w, tone: 'prep', role: 'Link / Preposition' };
    }
    if (idx === 0) {
      return { text: w, tone: 'subject', role: 'Subject / Opening' };
    }
    if (idx === 1) {
      return { text: w, tone: highlightTone ?? 'verb', role: 'Core Verb' };
    }
    return { text: w, tone: 'noun' };
  });
}

export function getGrammarInUseUnitBundle(
  unitNumber: number,
  extraSeed = 0
): GrammarInUseUnitBundle {
  const clamped = Math.max(1, Math.min(145, Math.floor(unitNumber)));
  const meta = getGiuUnitMeta(clamped) ?? {
    unit: clamped,
    section: 1,
    titleEn: `Unit ${clamped}`,
    titleId: `Unit ${clamped}`,
  };
  const secMeta =
    GIU_SECTIONS.find((s) => s.section === meta.section) ?? GIU_SECTIONS[0];
  const raw = getGiuRawUnitContent(clamped);

  const baseSeed = clamped * 37 + extraSeed * 101;

  const motionSpec: GrammarMotionSpec = {
    mode: 'morph',
    badge: `2D Contrast Board • Unit ${clamped}`,
    captionId: raw.contrast.noteId,
    beforeLabel: `Pattern 1: ${raw.contrast.leftLabel}`,
    afterLabel: `Pattern 2: ${raw.contrast.rightLabel}`,
    beforeTokens: sentenceToMotionTokens(raw.contrast.leftExample, 'verb'),
    afterTokens: sentenceToMotionTokens(raw.contrast.rightExample, 'highlight'),
    audioSentence: raw.contrast.leftExample,
  };

  const rotatedBuilds =
    extraSeed === 0
      ? raw.builds
      : seededShuffle(raw.builds, baseSeed + 11);
  const builderCount = extraSeed === 0 ? Math.min(8, rotatedBuilds.length) : Math.min(6, rotatedBuilds.length);

  const situationalBuilders: GiuBuilderExercise[] = rotatedBuilds
    .slice(0, builderCount)
    .map((b, idx) => ({
      id: `u${clamped}-b-${extraSeed}-${idx}`,
      situation: b.sit,
      targetSentence: b.t,
      acceptedVariants: expandAcceptedVariants(b.t, b.v),
      wordChips: tokenizeSentenceToChips(b.t, baseSeed + idx * 17 + 3),
    }));

  const rotatedFixes =
    extraSeed === 0
      ? raw.fixes
      : seededShuffle(raw.fixes, baseSeed + 29);
  const fixCount = Math.min(6, rotatedFixes.length);

  const sentenceFixes: GiuFixExercise[] = rotatedFixes
    .slice(0, fixCount)
    .map((f, idx) => {
      const isAlreadyOk = f.w.trim() === f.r.trim();
      return {
        id: `u${clamped}-f-${extraSeed}-${idx}`,
        shownSentence: f.w,
        correctSentence: f.r,
        acceptedVariants: expandAcceptedVariants(f.r),
        isAlreadyOk,
        wordChips: tokenizeSentenceToChips(f.r, baseSeed + idx * 23 + 7),
        explanationId: f.e,
      };
    });

  const rotatedGaps =
    extraSeed === 0
      ? raw.gaps
      : seededShuffle(raw.gaps, baseSeed + 53);
  const gapCount = Math.min(12, rotatedGaps.length);

  const nuanceGaps: GiuGapExercise[] = rotatedGaps
    .slice(0, gapCount)
    .map((g, idx) => {
      const uniqueWrong = Array.from(new Set(g.o.filter((opt) => opt !== g.a)));
      const allOpts = seededShuffle([g.a, ...uniqueWrong], baseSeed + idx * 31 + 13);
      return {
        id: `u${clamped}-g-${extraSeed}-${idx}`,
        context: g.c,
        sentenceWithBlank: g.s,
        options: allOpts,
        correctAnswer: g.a,
        explanationId: g.e,
      };
    });

  const shadowPool: GiuShadowItem[] = [
    {
      sentence: raw.contrast.leftExample,
      noteId: `${raw.contrast.leftLabel} — ${raw.contrast.noteId}`,
    },
    {
      sentence: raw.contrast.rightExample,
      noteId: `${raw.contrast.rightLabel} — compare the nuance`,
    },
    ...raw.points.flatMap((pt) =>
      pt.examples.slice(0, 1).map((ex) => ({
        sentence: ex,
        noteId: `Section ${pt.label}: ${pt.headingId}`,
      }))
    ),
  ];

  const shadowItems = shadowPool.slice(0, 4);

  return {
    unitNumber: clamped,
    sectionNumber: secMeta.section,
    sectionTitleEn: secMeta.titleEn,
    sectionTitleId: secMeta.titleId,
    titleEn: meta.titleEn,
    titleId: meta.titleId,
    summaryId: raw.summaryId,
    points: raw.points,
    contrast: raw.contrast,
    pitfall: raw.pitfall,
    motionSpec,
    situationalBuilders,
    sentenceFixes,
    nuanceGaps,
    shadowItems,
  };
}
