import { notFound, redirect } from 'next/navigation';
import { BasicEnglishPlayer } from '@/components/basic-english/BasicEnglishPlayer';
import {
  BASIC_ENGLISH_CHAPTER_LIST,
  getBasicEnglishChapterBundle,
} from '@/lib/curriculum/basic-english-curriculum';
import { getAuthenticatedUser, getOrCreateProfile } from '@/lib/db/repository';

export default async function BasicEnglishChapterPage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const identity = await getAuthenticatedUser();
  if (!identity) redirect('/masuk');

  const profile = await getOrCreateProfile(identity);

  const { chapterId } = await params;
  const chapterNum = Number(chapterId);
  if (!Number.isInteger(chapterNum) || chapterNum < 1 || chapterNum > 64) {
    notFound();
  }

  const bundle = getBasicEnglishChapterBundle(chapterNum, 0);
  const nextMeta =
    BASIC_ENGLISH_CHAPTER_LIST.find((c) => c.chapterNumber === chapterNum + 1) ?? null;
  const initialProgress =
    profile.basic_english_progress?.[String(chapterNum)] ?? null;

  return (
    <BasicEnglishPlayer
      key={chapterNum}
      chapter={bundle}
      nextChapterTitle={nextMeta?.titleEn ?? null}
      initialProgress={initialProgress}
    />
  );
}
