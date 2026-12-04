-- ============================================================================
-- icantooth — Skema Database Lengkap (Fase 1, 2, & 3)
-- PostgreSQL + Supabase Auth + Row Level Security (RLS) penuh
-- ============================================================================

create extension if not exists "pgcrypto";

-- Fungsi helper auto-update updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ============================================================================
-- 1. PROFILES (Profil Murid & Ringkasan Diagnostik Hidup)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default 'Murid icantooth',
  target_band numeric(2,1) not null default 7.0 check (target_band >= 4.0 and target_band <= 9.0),
  target_reason text default '',
  test_date date,
  daily_study_minutes integer not null default 30 check (daily_study_minutes between 10 and 360),
  previous_experience text default '',
  feared_skill text default 'writing' check (feared_skill in ('listening', 'reading', 'writing', 'speaking')),
  learning_style text default 'campuran',
  cefr_level text not null default 'A0' check (cefr_level in ('A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  estimated_listening numeric(2,1) not null default 3.5 check (estimated_listening between 0.0 and 9.0),
  estimated_reading numeric(2,1) not null default 3.5 check (estimated_reading between 0.0 and 9.0),
  estimated_writing numeric(2,1) not null default 3.0 check (estimated_writing between 0.0 and 9.0),
  estimated_speaking numeric(2,1) not null default 3.0 check (estimated_speaking between 0.0 and 9.0),
  estimated_overall numeric(2,1) not null default 3.5 check (estimated_overall between 0.0 and 9.0),
  current_roadmap_phase integer not null default 1 check (current_roadmap_phase between 1 and 4),
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  recurring_errors jsonb not null default '[]'::jsonb,
  streak_days integer not null default 0,
  last_study_date date,
  total_study_minutes integer not null default 0,
  sessions_count integer not null default 0,
  onboarding_completed boolean not null default false,
  placement_completed boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- Trigger otomatis membuat baris profil saat user mendaftar di Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(coalesce(new.email, 'Murid'), '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ============================================================================
-- 2. PLACEMENT_RESULTS (Hasil Tes Penempatan Adaptif & Laporan Level)
-- ============================================================================
create table if not exists public.placement_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  started_from_zero boolean not null default false,
  objective_score integer not null default 0,
  max_objective_score integer not null default 0,
  stopped_at_stage integer not null default 1,
  early_stopped boolean not null default false,
  production_mode text not null default 'writing' check (production_mode in ('writing', 'speaking', 'skipped_a0')),
  production_prompt text not null default '',
  production_response text not null default '',
  assigned_cefr text not null check (assigned_cefr in ('A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  estimated_bands jsonb not null default '{}'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  gap_analysis text not null default '',
  realistic_timeline text not null default '',
  coach_decision text not null default '',
  coach_reasoning text not null default '',
  first_concrete_step text not null default '',
  raw_answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_placement_results_user on public.placement_results(user_id, created_at desc);

-- ============================================================================
-- 3. ROADMAP_PROGRESS (Progres 4 Fase Kriteria Lulus)
-- ============================================================================
create table if not exists public.roadmap_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  phase_number integer not null check (phase_number between 1 and 4),
  status text not null default 'locked' check (status in ('locked', 'active', 'completed')),
  criteria_progress jsonb not null default '[]'::jsonb,
  weekly_schedule jsonb not null default '[]'::jsonb,
  unlocked_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, phase_number)
);

create trigger trg_roadmap_progress_updated_at
before update on public.roadmap_progress
for each row execute function public.set_updated_at();

-- ============================================================================
-- 4. SESSIONS (Sesi Belajar dengan Materi Buatan AI Saat Itu Juga)
-- ============================================================================
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic text not null,
  topic_source text not null default 'ai_recommended' check (topic_source in ('ai_recommended', 'user_selected')),
  skill_focus text not null default 'grammar' check (skill_focus in ('vocabulary', 'grammar', 'reading', 'listening', 'writing', 'speaking')),
  cefr_level_at_time text not null default 'A1',
  coach_selection_reasoning text not null default '',
  goal_sentence text not null default '',
  lesson_content jsonb not null default '{}'::jsonb,
  status text not null default 'active' check (status in ('active', 'completed')),
  score integer check (score between 0 and 100),
  coach_summary text,
  coach_decision text check (coach_decision in ('ulangi', 'lanjut', 'naik_level')),
  coach_decision_reason text,
  next_concrete_step text,
  production_mode text not null default 'writing' check (production_mode in ('writing', 'speaking')),
  production_prompt text not null default '',
  production_response text,
  production_feedback text,
  production_score integer check (production_score between 0 and 100),
  estimated_bands_snapshot jsonb,
  duration_minutes integer not null default 15,
  created_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz
);

create index if not exists idx_sessions_user on public.sessions(user_id, created_at desc);

-- ============================================================================
-- 5. EXERCISES (Soal Bertahap di Dalam Sesi: Mudah, Sedang, Menantang)
-- ============================================================================
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  order_index integer not null,
  difficulty text not null check (difficulty in ('mudah', 'sedang', 'menantang')),
  question_type text not null check (question_type in ('multiple_choice', 'fill_blank')),
  prompt text not null,
  options jsonb not null default '[]'::jsonb,
  correct_answer text not null,
  explanation text not null default '',
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_exercises_session on public.exercises(session_id, order_index asc);

-- ============================================================================
-- 6. ANSWERS (Jawaban Murid & Koreksi KENAPA Salah dari AI)
-- ============================================================================
create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  session_id uuid not null references public.sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  user_answer text not null default '',
  is_correct boolean not null default false,
  ai_explanation text not null default '',
  error_tag text,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_answers_session on public.answers(session_id);

-- ============================================================================
-- 7. ERROR_PATTERNS (Pola Kesalahan Berulang Murid)
-- ============================================================================
create table if not exists public.error_patterns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  pattern_key text not null,
  category text not null default 'grammar' check (category in ('grammar', 'vocabulary', 'cohesion', 'pronunciation', 'comprehension', 'task_response')),
  title text not null,
  description text not null default '',
  example_wrong text not null default '',
  example_right text not null default '',
  occurrences integer not null default 1,
  resolved boolean not null default false,
  last_seen_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, pattern_key)
);

create index if not exists idx_error_patterns_user on public.error_patterns(user_id, occurrences desc);

-- ============================================================================
-- 8. REVIEW_ITEMS (Jadwal Spaced Repetition: 1h -> 3h -> 7h -> 14h -> 30h+)
-- ============================================================================
create table if not exists public.review_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  source_session_id uuid references public.sessions(id) on delete set null,
  item_type text not null default 'vocabulary' check (item_type in ('vocabulary', 'grammar_fix', 'question')),
  front_prompt text not null,
  back_answer text not null,
  explanation text not null default '',
  context_sentence text not null default '',
  interval_days integer not null default 1,
  ease_factor numeric(3,2) not null default 2.50,
  repetitions integer not null default 0,
  next_review_at timestamptz not null default (timezone('utc', now()) + interval '1 day'),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_review_items_due on public.review_items(user_id, next_review_at asc);

-- ============================================================================
-- 9. WRITING_SUBMISSIONS (Latihan Khusus IELTS Writing Task 1 & 2)
-- ============================================================================
create table if not exists public.writing_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  task_type text not null check (task_type in ('task_1', 'task_2')),
  prompt text not null,
  essay_text text not null,
  word_count integer not null default 0,
  duration_seconds integer not null default 0,
  estimated_band numeric(2,1) not null,
  criteria_scores jsonb not null default '{}'::jsonb,
  problematic_sentences jsonb not null default '[]'::jsonb,
  model_answer text not null default '',
  coach_feedback text not null default '',
  created_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- 10. SPEAKING_ATTEMPTS (Simulasi IELTS Speaking Part 1, 2, 3)
-- ============================================================================
create table if not exists public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  part text not null check (part in ('part_1', 'part_2', 'part_3')),
  prompt text not null,
  transcript text not null,
  duration_seconds integer not null default 0,
  estimated_band numeric(2,1) not null,
  criteria_feedback jsonb not null default '{}'::jsonb,
  improved_sample text not null default '',
  created_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- 11. WEEKLY_REPORTS (Laporan Mingguan Otomatis & Keputusan Strategi)
-- ============================================================================
create table if not exists public.weekly_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_start date not null,
  week_end date not null,
  sessions_completed integer not null default 0,
  study_minutes integer not null default 0,
  level_change_summary text not null default '',
  consistency_note text not null default '',
  improving_patterns jsonb not null default '[]'::jsonb,
  recurring_patterns jsonb not null default '[]'::jsonb,
  next_week_decisions jsonb not null default '{}'::jsonb,
  outside_habits jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) — Murid HANYA Bisa Akses Datanya Sendiri
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.placement_results enable row level security;
alter table public.roadmap_progress enable row level security;
alter table public.sessions enable row level security;
alter table public.exercises enable row level security;
alter table public.answers enable row level security;
alter table public.error_patterns enable row level security;
alter table public.review_items enable row level security;
alter table public.writing_submissions enable row level security;
alter table public.speaking_attempts enable row level security;
alter table public.weekly_reports enable row level security;

-- Kebijakan untuk profiles (id = auth.uid())
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Kebijakan untuk tabel berbasis user_id = auth.uid()
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'placement_results',
    'roadmap_progress',
    'sessions',
    'exercises',
    'answers',
    'error_patterns',
    'review_items',
    'writing_submissions',
    'speaking_attempts',
    'weekly_reports'
  ]
  loop
    execute format('create policy %I on public.%I for select using (auth.uid() = user_id)', tbl || '_select_own', tbl);
    execute format('create policy %I on public.%I for insert with check (auth.uid() = user_id)', tbl || '_insert_own', tbl);
    execute format('create policy %I on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id)', tbl || '_update_own', tbl);
    execute format('create policy %I on public.%I for delete using (auth.uid() = user_id)', tbl || '_delete_own', tbl);
  end loop;
end;
$$;
