import { GIU_SECTIONS, GIU_TOTAL_UNITS, GIU_UNITS } from './meta';
import type { GiuSectionMeta, GiuUnitMeta } from './types';
import { GrammarUnitProgress } from '@/types/domain';

export interface GiuSectionProgressItem {
  section: number;
  titleEn: string;
  titleId: string;
  unitRange: [number, number];
  completedCount: number;
  totalCount: number;
  pct: number;
  roundsTotal: number;
  nextUnitInSection: number;
}

export interface GiuCompletedUnitActivity {
  unitNumber: number;
  section: number;
  titleEn: string;
  titleId: string;
  roundsCompleted: number;
  extraDrillsDone: number;
  updatedAt: string;
}

export interface GrammarInUseSummary {
  completedUnitsCount: number;
  completionPct: number;
  totalRoundsPracticed: number;
  totalExtraDrills: number;
  nextUnit: GiuUnitMeta;
  activeSection: GiuSectionMeta;
  sectionStats: GiuSectionProgressItem[];
  recentActivities: GiuCompletedUnitActivity[];
}

export function computeGrammarInUseSummary(
  progressMap: Record<string, GrammarUnitProgress> | undefined
): GrammarInUseSummary {
  const map = progressMap ?? {};
  const entries = Object.values(map).filter((e) => e && e.completed);

  const completedUnitsCount = entries.length;
  const totalRoundsPracticed = Object.values(map).reduce(
    (acc, e) => acc + (e?.roundsCompleted ?? 0),
    0
  );
  const totalExtraDrills = Object.values(map).reduce(
    (acc, e) => acc + (e?.extraDrillsDone ?? 0),
    0
  );

  const nextUnit =
    GIU_UNITS.find((u) => !map[String(u.unit)]?.completed) ??
    GIU_UNITS[GIU_UNITS.length - 1];

  const activeSection =
    GIU_SECTIONS.find((s) => s.section === nextUnit.section) ?? GIU_SECTIONS[0];

  const sectionStats: GiuSectionProgressItem[] = GIU_SECTIONS.map((sec) => {
    const unitsInSec = GIU_UNITS.filter((u) => u.section === sec.section);
    const doneCount = unitsInSec.filter((u) => map[String(u.unit)]?.completed).length;
    const firstIncomplete =
      unitsInSec.find((u) => !map[String(u.unit)]?.completed)?.unit ?? sec.unitRange[0];
    const roundsTotal = unitsInSec.reduce(
      (acc, u) => acc + (map[String(u.unit)]?.roundsCompleted ?? 0),
      0
    );
    return {
      section: sec.section,
      titleEn: sec.titleEn,
      titleId: sec.titleId,
      unitRange: sec.unitRange,
      completedCount: doneCount,
      totalCount: unitsInSec.length,
      pct: Math.round((doneCount / Math.max(1, unitsInSec.length)) * 100),
      roundsTotal,
      nextUnitInSection: firstIncomplete,
    };
  });

  const recentActivities: GiuCompletedUnitActivity[] = [...entries]
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .map((entry) => {
      const meta = GIU_UNITS.find((u) => u.unit === entry.unitNumber) ?? GIU_UNITS[0];
      return {
        unitNumber: entry.unitNumber,
        section: meta.section,
        titleEn: meta.titleEn,
        titleId: meta.titleId,
        roundsCompleted: entry.roundsCompleted,
        extraDrillsDone: entry.extraDrillsDone ?? 0,
        updatedAt: entry.updatedAt,
      };
    });

  return {
    completedUnitsCount,
    completionPct: Math.round((completedUnitsCount / GIU_TOTAL_UNITS) * 100),
    totalRoundsPracticed,
    totalExtraDrills,
    nextUnit,
    activeSection,
    sectionStats,
    recentActivities,
  };
}
