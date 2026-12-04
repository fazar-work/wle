import 'server-only';
import { cookies } from 'next/headers';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { BASIC_ENGLISH_CHAPTER_LIST } from '@/lib/curriculum/basic-english-curriculum';
import { getGiuUnitMeta } from '@/lib/curriculum/grammar-in-use/meta';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { LOCAL_AUTH_COOKIE, readLocalDb, writeLocalDb } from './local-store';
import {
  BasicChapterProgress,
  GrammarUnitProgress,
  RecurringErrorSummary,
  StudentProfile,
} from '@/types/domain';

export interface AuthUserIdentity {
  id: string;
  email: string;
  full_name: string;
  storageMode: 'supabase' | 'local';
}

export interface MissedItemInput {
  prompt: string;
  correctAnswer: string;
  explanation: string;
}

function buildDefaultProfile(identity: AuthUserIdentity): StudentProfile {
  const now = new Date().toISOString();
  return {
    id: identity.id,
    email: identity.email,
    full_name: identity.full_name || 'Sobat WLE',
    daily_study_minutes: 30,
    basic_english_progress: {},
    grammar_in_use_progress: {},
    recurring_errors: [],
    streak_days: 0,
    last_study_date: null,
    total_study_minutes: 0,
    sessions_count: 0,
    created_at: now,
    updated_at: now,
  };
}

function asRecord<T>(val: unknown): Record<string, T> {
  return val && typeof val === 'object' && !Array.isArray(val)
    ? (val as Record<string, T>)
    : {};
}

function normalizeProfileRow(row: Record<string, unknown>): StudentProfile {
  return {
    id: String(row.id),
    email: String(row.email ?? ''),
    full_name: String(row.full_name ?? 'Sobat WLE'),
    daily_study_minutes: Number(row.daily_study_minutes ?? 30),
    basic_english_progress: asRecord<BasicChapterProgress>(row.basic_english_progress),
    grammar_in_use_progress: asRecord<GrammarUnitProgress>(row.grammar_in_use_progress),
    recurring_errors: Array.isArray(row.recurring_errors)
      ? (row.recurring_errors as RecurringErrorSummary[])
      : [],
    streak_days: Number(row.streak_days ?? 0),
    last_study_date: row.last_study_date ? String(row.last_study_date) : null,
    total_study_minutes: Number(row.total_study_minutes ?? 0),
    sessions_count: Number(row.sessions_count ?? 0),
    created_at: String(row.created_at ?? new Date().toISOString()),
    updated_at: String(row.updated_at ?? new Date().toISOString()),
  };
}

export async function getAuthenticatedUser(): Promise<AuthUserIdentity | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        const meta = data.user.user_metadata ?? {};
        return {
          id: data.user.id,
          email: data.user.email ?? '',
          full_name:
            meta.full_name ||
            meta.name ||
            (data.user.email ? data.user.email.split('@')[0] : 'Murid'),
          storageMode: 'supabase',
        };
      }
    }
  }

  const cookieStore = await cookies();
  const localUid = cookieStore.get(LOCAL_AUTH_COOKIE)?.value;
  if (!localUid) return null;

  const db = readLocalDb();
  const user = db.users.find((u) => u.id === localUid);
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    storageMode: 'local',
  };
}

export async function getOrCreateProfile(
  identity: AuthUserIdentity
): Promise<StudentProfile> {
  if (identity.storageMode === 'supabase') {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data: existing } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', identity.id)
        .maybeSingle();

      if (existing) {
        return normalizeProfileRow(existing);
      }

      const fresh = buildDefaultProfile(identity);
      const { data: inserted, error } = await supabase
        .from('profiles')
        .insert({
          id: fresh.id,
          email: fresh.email,
          full_name: fresh.full_name,
        })
        .select('*')
        .single();

      if (!error && inserted) {
        return normalizeProfileRow(inserted);
      }
      return fresh;
    }
  }

  const db = readLocalDb();
  if (!db.profiles[identity.id]) {
    db.profiles[identity.id] = buildDefaultProfile(identity);
    writeLocalDb(db);
  }
  return normalizeProfileRow(db.profiles[identity.id] as unknown as Record<string, unknown>);
}

async function persistProfileUpdates(
  identity: AuthUserIdentity,
  current: StudentProfile,
  updates: Partial<StudentProfile>
): Promise<StudentProfile> {
  if (identity.storageMode === 'supabase') {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', identity.id)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return normalizeProfileRow(data);
    }
  }

  const db = readLocalDb();
  const raw = (db.profiles[identity.id] ?? current) as StudentProfile;
  db.profiles[identity.id] = { ...raw, ...updates };
  writeLocalDb(db);
  return normalizeProfileRow(db.profiles[identity.id] as unknown as Record<string, unknown>);
}

export async function updateProfileSettings(
  identity: AuthUserIdentity,
  patch: Partial<Pick<StudentProfile, 'full_name' | 'daily_study_minutes'>>
): Promise<StudentProfile> {
  const current = await getOrCreateProfile(identity);
  return persistProfileUpdates(identity, current, {
    ...patch,
    updated_at: new Date().toISOString(),
  });
}

function computeNextStreak(
  lastStudyDate: string | null,
  currentStreak: number
): { streak: number; todayStr: string } {
  const todayStr = new Date().toISOString().slice(0, 10);
  if (!lastStudyDate) return { streak: 1, todayStr };
  if (lastStudyDate === todayStr) return { streak: Math.max(1, currentStreak), todayStr };
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (lastStudyDate === yesterday) return { streak: currentStreak + 1, todayStr };
  return { streak: 1, todayStr };
}

function mergeRecurringErrors(
  existing: RecurringErrorSummary[],
  patternKey: string,
  title: string,
  missedItems: MissedItemInput[]
): RecurringErrorSummary[] {
  const now = new Date().toISOString();
  const errMap = new Map<string, RecurringErrorSummary>();
  for (const e of existing) errMap.set(e.pattern_key, { ...e });

  const first = missedItems[0];
  if (first) {
    const prev = errMap.get(patternKey);
    errMap.set(patternKey, {
      pattern_key: patternKey,
      category: 'grammar',
      title,
      description: first.explanation,
      example_wrong: first.prompt,
      example_right: first.correctAnswer,
      occurrences: (prev?.occurrences ?? 0) + 1,
      last_seen_at: now,
    });
  }

  return Array.from(errMap.values())
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, 12);
}

function buildStudyStatsUpdate(current: StudentProfile, durationMinutes: number) {
  const { streak, todayStr } = computeNextStreak(current.last_study_date, current.streak_days);
  return {
    streak_days: streak,
    last_study_date: todayStr,
    total_study_minutes: current.total_study_minutes + durationMinutes,
    sessions_count: current.sessions_count + 1,
    updated_at: new Date().toISOString(),
  };
}

export async function saveBasicEnglishChapterProgress(
  identity: AuthUserIdentity,
  params: {
    chapterNumber: number;
    masteredVocab: number;
    isExtraDrill: boolean;
    durationMinutes: number;
    missedItems: MissedItemInput[];
  }
): Promise<StudentProfile> {
  const current = await getOrCreateProfile(identity);
  const key = String(params.chapterNumber);
  const existingMap = current.basic_english_progress ?? {};
  const prev = existingMap[key];

  const nextEntry: BasicChapterProgress = {
    chapterNumber: params.chapterNumber,
    completed: true,
    roundsCompleted: (prev?.roundsCompleted ?? 0) + 1,
    extraDrillsDone: (prev?.extraDrillsDone ?? 0) + (params.isExtraDrill ? 1 : 0),
    masteredVocab: Math.max(prev?.masteredVocab ?? 0, params.masteredVocab),
    updatedAt: new Date().toISOString(),
  };

  const chMeta = BASIC_ENGLISH_CHAPTER_LIST.find(
    (c) => c.chapterNumber === params.chapterNumber
  );

  return persistProfileUpdates(identity, current, {
    basic_english_progress: { ...existingMap, [key]: nextEntry },
    recurring_errors: mergeRecurringErrors(
      current.recurring_errors,
      `basic_ch_${params.chapterNumber}`,
      `Basic English • Bab ${params.chapterNumber}: ${chMeta?.titleId ?? ''}`,
      params.missedItems
    ),
    ...buildStudyStatsUpdate(current, params.durationMinutes),
  });
}

export async function saveGrammarInUseUnitProgress(
  identity: AuthUserIdentity,
  params: {
    unitNumber: number;
    isExtraDrill: boolean;
    durationMinutes: number;
    missedItems: MissedItemInput[];
  }
): Promise<StudentProfile> {
  const current = await getOrCreateProfile(identity);
  const key = String(params.unitNumber);
  const existingMap = current.grammar_in_use_progress ?? {};
  const prev = existingMap[key];

  const nextEntry: GrammarUnitProgress = {
    unitNumber: params.unitNumber,
    completed: true,
    roundsCompleted: (prev?.roundsCompleted ?? 0) + 1,
    extraDrillsDone: (prev?.extraDrillsDone ?? 0) + (params.isExtraDrill ? 1 : 0),
    updatedAt: new Date().toISOString(),
  };

  const meta = getGiuUnitMeta(params.unitNumber);

  return persistProfileUpdates(identity, current, {
    grammar_in_use_progress: { ...existingMap, [key]: nextEntry },
    recurring_errors: mergeRecurringErrors(
      current.recurring_errors,
      `giu_unit_${params.unitNumber}`,
      `Grammar in Use • Unit ${params.unitNumber}: ${meta?.titleEn ?? ''}`,
      params.missedItems
    ),
    ...buildStudyStatsUpdate(current, params.durationMinutes),
  });
}
