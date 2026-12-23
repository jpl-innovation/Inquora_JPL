'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useInBrowser } from '@/components/ui/browser';
import { t } from '@/i18n/vi';
import { doneSteps } from '@/lib/lesson';
import { emptyDraft, emptyLesson, readDraft, readLesson, STEPS } from '@/lib/storage';

/** Progress and the one Continue button. Shows a new student's version until saved progress can be read. */
export function ContinueLesson() {
  const h = t.home;
  const ready = useInBrowser();
  const { lesson, done } = useMemo(() => {
    const lesson = ready ? readLesson('question-builder') : emptyLesson();
    return { lesson, done: doneSteps(lesson, ready ? readDraft('lesson').value : emptyDraft()) };
  }, [ready]);
  const fresh = done.length === 0 && lesson.step === 'intro';
  const finished = lesson.completedAt !== null;
  return (
    <>
      <div className="mt-7 flex gap-1" aria-hidden="true">
        {STEPS.map((step) => (
          <span key={step} className={`h-3 flex-1 border-b-[3px] ${finished || done.includes(step) ? 'border-ink bg-yellow' : 'border-line'}`} />
        ))}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-6">
        <span>{finished ? h.finished : h.progress(done.length, STEPS.length)}</span>
        {!fresh && <span className="text-soft">{h.minutes(Math.floor(lesson.seconds / 60))}</span>}
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/milestones/question-builder/" className="btn max-sm:w-full">
          {finished ? h.reopen : fresh ? h.begin : h.continue}
        </Link>
        {!fresh && !finished && <span>{h.nextUp(t.steps[lesson.step])}</span>}
      </p>
    </>
  );
}
