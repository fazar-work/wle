import { notFound, redirect } from 'next/navigation';
import { GrammarInUsePlayer } from '@/components/grammar-in-use/GrammarInUsePlayer';
import { getGrammarInUseUnitBundle } from '@/lib/curriculum/grammar-in-use/bundle';
import { getGiuUnitMeta } from '@/lib/curriculum/grammar-in-use/meta';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';

export default async function GrammarInUseUnitPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const identity = await getAuthenticatedUser();
  if (!identity) redirect('/masuk');

  const profile = await getOrCreateProfile(identity);

  const { unitId } = await params;
  const unitNum = Number(unitId);
  if (!Number.isInteger(unitNum) || unitNum < 1 || unitNum > 145) {
    notFound();
  }

  const bundle = getGrammarInUseUnitBundle(unitNum, 0);
  const nextMeta = getGiuUnitMeta(unitNum + 1);
  const initialProgress =
    profile.grammar_in_use_progress?.[String(unitNum)] ?? null;

  return (
    <GrammarInUsePlayer
      key={unitNum}
      unit={bundle}
      nextUnitTitle={nextMeta?.titleEn ?? null}
      initialProgress={initialProgress}
    />
  );
}
