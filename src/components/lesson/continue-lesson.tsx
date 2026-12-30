'use client';

import Link from 'next/link';
import { Peek } from '@/components/ui/logo';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '#words';
import { isPath } from '@/lib/storage';
import type { MilestoneSlug } from '@/lib/types';
import { useNext, useProgress } from './next-lesson';

/** Progress once there is some, and the button. Only the lesson to open next has a filled one. */
export function ContinueLesson({ slug, name }: { slug: MilestoneSlug; name: string }) {
  const h = t.home;
  const { steps, lesson, done, fresh, finished } = useProgress(slug);
  const isNext = useNext().next?.slug === slug;
  const lessons = steps.length - 1; // the last step of a pathway saves the work
  return (
    <>
      {!fresh && (
        <div className="mb-2.5 flex gap-3" aria-hidden="true">
          {steps.map((step) => (
            <StillAsking key={step} done={finished || done.includes(step)} />
          ))}
        </div>
      )}
      <p className="flex flex-wrap gap-x-6">
        <span>{finished ? h.finished : fresh ? (isPath(slug) ? h.lessons(lessons) : h.length(steps.length)) : h.progress(done.length, steps.length)}</span>
        {!fresh && <span className="text-soft">{h.minutes(Math.floor(lesson.seconds / 60))}</span>}
      </p>
      <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={`/milestones/${slug}/`} className={`btn max-sm:w-full ${isNext ? '' : 'btn-quiet'}`}>
          <Peek />
          {finished ? h.reopen : fresh ? h.begin : h.continue}
          <span className="sr-only">: {name}</span>
        </Link>
        {!fresh && !finished && <span>{h.nextUp(t.steps[lesson.step])}</span>}
      </p>
    </>
  );
}
