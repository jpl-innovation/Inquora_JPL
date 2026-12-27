'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useInBrowser } from '@/components/ui/browser';
import { Peek } from '@/components/ui/logo';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '#words';
import { keptSteps } from '@/lib/lesson';
import { emptyLesson, readLesson, stepsOf } from '@/lib/storage';
import type { MilestoneSlug } from '@/lib/types';

/** Progress and the one Continue button. Shows a new student's version until saved progress can be read. */
export function ContinueLesson({ slug, name }: { slug: MilestoneSlug; name: string }) {
  const h = t.home;
  const steps = stepsOf(slug);
  const ready = useInBrowser();
  const { lesson, done } = useMemo(() => {
    const lesson = ready ? readLesson(slug) : emptyLesson(stepsOf(slug));
    return { lesson, done: ready ? keptSteps(slug, lesson) : [] };
  }, [ready, slug]);
  const fresh = done.length === 0 && lesson.step === steps[0];
  const finished = lesson.completedAt !== null;
  return (
    <>
      <div className="flex gap-3" aria-hidden="true">
        {steps.map((step) => (
          <StillAsking key={step} done={finished || done.includes(step)} />
        ))}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-6">
        <span>{finished ? h.finished : h.progress(done.length, steps.length)}</span>
        {!fresh && <span className="text-soft">{h.minutes(Math.floor(lesson.seconds / 60))}</span>}
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={`/milestones/${slug}/`} className="btn max-sm:w-full">
          <Peek />
          {finished ? h.reopen : fresh ? h.begin : h.continue}
          <span className="sr-only">: {name}</span>
        </Link>
        {!fresh && !finished && <span>{h.nextUp(t.steps[lesson.step])}</span>}
      </p>
    </>
  );
}
