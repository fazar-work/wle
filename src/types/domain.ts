export interface RecurringErrorSummary {
  pattern_key: string;
  category: 'grammar' | 'vocabulary' | 'pronunciation';
  title: string;
  description: string;
  example_wrong: string;
  example_right: string;
  occurrences: number;
  last_seen_at: string;
}

/** Progres satu bab Basic English (Practice Makes Perfect). */
export interface BasicChapterProgress {
  chapterNumber: number;
  completed: boolean;
  roundsCompleted: number;
  extraDrillsDone: number;
  masteredVocab: number;
  updatedAt: string;
}

/** Progres satu unit English Grammar in Use. */
export interface GrammarUnitProgress {
  unitNumber: number;
  completed: boolean;
  roundsCompleted: number;
  extraDrillsDone: number;
  updatedAt: string;
}

export interface StudentProfile {
  id: string;
  email: string;
  full_name: string;
  daily_study_minutes: number;
  basic_english_progress?: Record<string, BasicChapterProgress>;
  grammar_in_use_progress?: Record<string, GrammarUnitProgress>;
  recurring_errors: RecurringErrorSummary[];
  streak_days: number;
  last_study_date: string | null;
  total_study_minutes: number;
  sessions_count: number;
  created_at: string;
  updated_at: string;
}

export type VideoCharacterId = 'milo' | 'nadia' | 'bagas' | 'claire' | 'oliver';

export type VideoExpression =
  | 'warm'
  | 'curious'
  | 'oops'
  | 'joyful'
  | 'confident'
  | 'thinking';
