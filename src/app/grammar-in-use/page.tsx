import { redirect } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { GrammarInUseHub } from '@/components/grammar-in-use/GrammarInUseHub';
import { computeBasicEnglishSummary } from '@/lib/curriculum/basic-english-analytics';
import { computeGrammarInUseSummary } from '@/lib/curriculum/grammar-in-use/analytics';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';
import { isHdVoiceConfigured } from '@/lib/ai/voice-status';

export default async function GrammarInUsePage() {
  const identity = await getAuthenticatedUser();
  if (!identity) redirect('/masuk');

  const profile = await getOrCreateProfile(identity);
  const basicSummary = computeBasicEnglishSummary(profile.basic_english_progress);
  const giuSummary = computeGrammarInUseSummary(profile.grammar_in_use_progress);

  return (
    <AppShell
      userName={profile.full_name}
      streakDays={profile.streak_days}
      storageMode={identity.storageMode}
      aiLive={isHdVoiceConfigured()}
      completedChaptersCount={basicSummary.completedChaptersCount}
      completedGrammarUnitsCount={giuSummary.completedUnitsCount}
    >
      <GrammarInUseHub progressMap={profile.grammar_in_use_progress ?? {}} />
    </AppShell>
  );
}
