-- WLE (We Learn English): Independent progress tracking columns for
-- Basic English (64 Chapters) and English Grammar in Use (145 Units).

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS basic_english_progress jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS grammar_in_use_progress jsonb NOT NULL DEFAULT '{}'::jsonb;
