'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useInBrowser } from '@/components/ui/browser';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '@/i18n/vi';
import { keptSteps, type LessonSlug } from '@/lib/lesson';
import { emptyLesson, readLesson, STEPS } from '@/lib/storage';

/** Progress and the one Continue button. Shows a new student's version until saved progress can be read. */
export function ContinueLesson({ slug }: { slug: LessonSlug }) {
  const h = t.home;
  const ready = useInBrowser();
  const { lesson, done } = useMemo(() => {
    const lesson = ready ? readLesson(slug) : emptyLesson();
    return { lesson, done: ready ? keptSteps(slug, lesson) : [] };
  }, [ready, slug]);
  const fresh = done.length === 0 && lesson.step === 'intro';
  const finished = lesson.completedAt !== null;
  return (
    <>
      <div className="flex gap-3" aria-hidden="true">
        {STEPS.map((step) => (
          <StillAsking key={step} done={finished || done.includes(step)} />
        ))}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-6">
        <span>{finished ? h.finished : h.progress(done.length, STEPS.length)}</span>
        {!fresh && <span className="text-soft">{h.minutes(Math.floor(lesson.seconds / 60))}</span>}
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={`/milestones/${slug}/`} className="btn max-sm:w-full">
          {finished ? h.reopen : fresh ? h.begin : h.continue}
        </Link>
        {!fresh && !finished && <span>{h.nextUp(t.steps[lesson.step])}</span>}
      </p>
    </>
  );
}
