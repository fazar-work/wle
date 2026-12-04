import type { GiuUnitContent } from './types';
import { getGiuUnitMeta } from './meta';
import { GIU_DATA_001_012 } from './data/units-001-012';
import { GIU_DATA_013_025 } from './data/units-013-025';
import { GIU_DATA_026_037 } from './data/units-026-037';
import { GIU_DATA_038_052 } from './data/units-038-052';
import { GIU_DATA_053_068 } from './data/units-053-068';
import { GIU_DATA_069_081 } from './data/units-069-081';
import { GIU_DATA_082_097 } from './data/units-082-097';
import { GIU_DATA_098_112 } from './data/units-098-112';
import { GIU_DATA_113_128 } from './data/units-113-128';
import { GIU_DATA_129_145 } from './data/units-129-145';

const ALL_BATCHES: GiuUnitContent[][] = [
  GIU_DATA_001_012,
  GIU_DATA_013_025,
  GIU_DATA_026_037,
  GIU_DATA_038_052,
  GIU_DATA_053_068,
  GIU_DATA_069_081,
  GIU_DATA_082_097,
  GIU_DATA_098_112,
  GIU_DATA_113_128,
  GIU_DATA_129_145,
];

const UNIT_MAP = new Map<number, GiuUnitContent>();
for (const batch of ALL_BATCHES) {
  for (const item of batch) {
    UNIT_MAP.set(item.unit, item);
  }
}

export function getRegisteredGiuCount(): number {
  return UNIT_MAP.size;
}

export function getGiuRawUnitContent(unit: number): GiuUnitContent {
  const found = UNIT_MAP.get(unit);
  if (found) return found;

  const meta = getGiuUnitMeta(unit) ?? {
    unit,
    section: 1,
    titleEn: `Unit ${unit}`,
    titleId: `Materi Unit ${unit}`,
  };

  return {
    unit: meta.unit,
    summaryId: `Pelajari penggunaan **${meta.titleEn}** (${meta.titleId}) dalam situasi nyata sehari-hari.`,
    points: [
      {
        label: 'A',
        headingId: meta.titleId,
        ruleId: `Gunakan pola **${meta.titleEn}** sesuai konteks kalimat.`,
        examples: ['We practise this pattern every day.', 'She understands the context clearly.'],
      },
    ],
    contrast: {
      leftLabel: meta.titleEn,
      leftExample: 'We practise this pattern every day.',
      rightLabel: 'Pembanding',
      rightExample: 'We are practising this pattern right now.',
      noteId: meta.titleId,
    },
    pitfall: {
      wrong: 'She practise every day.',
      right: 'She practises every day.',
      whyId: 'Perhatikan kesesuaian subjek dan bentuk kata kerja.',
    },
    gaps: [
      {
        s: 'She ___ English every morning.',
        a: 'studies',
        o: ['study', 'studying'],
        e: 'Subjek tunggal she diikuti kata kerja -s/-es pada present simple.',
      },
    ],
    fixes: [
      {
        w: 'She studies English every morning.',
        r: 'She studies English every morning.',
        e: 'Kalimat ini sudah tepat.',
      },
    ],
    builds: [
      {
        sit: 'Rina reads English books every morning. (she / study / every morning)',
        t: 'She studies every morning.',
      },
    ],
  };
}
