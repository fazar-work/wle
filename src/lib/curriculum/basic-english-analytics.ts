import {
  BASIC_ENGLISH_CHAPTER_LIST,
  BASIC_ENGLISH_MODULES,
  BasicChapterMeta,
  BasicModuleInfo,
} from './basic-english-curriculum';
import { BasicChapterProgress, StudentProfile } from '@/types/domain';

export interface ModuleProgressItem {
  moduleNumber: BasicModuleInfo['moduleNumber'];
  title: string;
  chapterRange: [number, number];
  completedCount: number;
  totalCount: number;
  pct: number;
  roundsTotal: number;
  nextChapterInModule: number;
}

export interface CompletedChapterActivity {
  chapterNumber: number;
  moduleNumber: number;
  titleId: string;
  titleEn: string;
  roundsCompleted: number;
  updatedAt: string;
}

export interface BasicEnglishSummary {
  completedChaptersCount: number;
  completionPct: number;
  totalRoundsPracticed: number;
  totalMasteredVocab: number;
  nextChapter: BasicChapterMeta;
  activeModule: BasicModuleInfo;
  moduleStats: ModuleProgressItem[];
  recentActivities: CompletedChapterActivity[];
}

export function computeBasicEnglishSummary(
  progressMap: Record<string, BasicChapterProgress> | undefined
): BasicEnglishSummary {
  const map = progressMap ?? {};
  const entries = Object.values(map).filter((e) => e && e.completed);

  const completedChaptersCount = entries.length;
  const totalRoundsPracticed = Object.values(map).reduce(
    (acc, e) => acc + (e?.roundsCompleted ?? 0),
    0
  );
  const totalMasteredVocab = entries.reduce((acc, e) => acc + (e.masteredVocab || 12), 0);

  const nextChapter =
    BASIC_ENGLISH_CHAPTER_LIST.find((c) => !map[String(c.chapterNumber)]?.completed) ??
    BASIC_ENGLISH_CHAPTER_LIST[BASIC_ENGLISH_CHAPTER_LIST.length - 1];

  const activeModule =
    BASIC_ENGLISH_MODULES.find((m) => m.moduleNumber === nextChapter.moduleNumber) ??
    BASIC_ENGLISH_MODULES[0];

  const moduleStats: ModuleProgressItem[] = BASIC_ENGLISH_MODULES.map((mod) => {
    const chInMod = BASIC_ENGLISH_CHAPTER_LIST.filter(
      (c) => c.moduleNumber === mod.moduleNumber
    );
    const doneCount = chInMod.filter((c) => map[String(c.chapterNumber)]?.completed).length;
    const firstIncomplete =
      chInMod.find((c) => !map[String(c.chapterNumber)]?.completed)?.chapterNumber ??
      mod.chapterRange[0];
    const roundsTotal = chInMod.reduce(
      (acc, c) => acc + (map[String(c.chapterNumber)]?.roundsCompleted ?? 0),
      0
    );
    return {
      moduleNumber: mod.moduleNumber,
      title: mod.title,
      chapterRange: mod.chapterRange,
      completedCount: doneCount,
      totalCount: chInMod.length,
      pct: Math.round((doneCount / Math.max(1, chInMod.length)) * 100),
      roundsTotal,
      nextChapterInModule: firstIncomplete,
    };
  });

  const recentActivities: CompletedChapterActivity[] = [...entries]
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .map((entry) => {
      const meta =
        BASIC_ENGLISH_CHAPTER_LIST.find((c) => c.chapterNumber === entry.chapterNumber) ??
        BASIC_ENGLISH_CHAPTER_LIST[0];
      return {
        chapterNumber: entry.chapterNumber,
        moduleNumber: meta.moduleNumber,
        titleId: meta.titleId,
        titleEn: meta.titleEn,
        roundsCompleted: entry.roundsCompleted,
        updatedAt: entry.updatedAt,
      };
    });

  return {
    completedChaptersCount,
    completionPct: Math.round((completedChaptersCount / 64) * 100),
    totalRoundsPracticed,
    totalMasteredVocab,
    nextChapter,
    activeModule,
    moduleStats,
    recentActivities,
  };
}

export type { StudentProfile };
