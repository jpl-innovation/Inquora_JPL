'use client';

import Link from 'next/link';
import { Peek } from '@/components/ui/logo';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '#words';
import { askAgain, isAnswered } from '@/lib/start';
import { useNext } from './next-lesson';

/** The way into the lesson to open next, as long as there is one. */
export function NextLesson({ className = '' }: { className?: string }) {
  const { next, begun } = useNext();
  if (!next) return null;
  return (
    <Link href={`/milestones/${next.slug}/`} className={`btn max-sm:w-full ${className}`}>
      <Peek />
      <span>
        {begun ? t.home.continue : t.home.begin} <span lang="en">{next.title}</span>
      </span>
    </Link>
  );
}

/** What to open next, why while it is not begun, and how much of Stage 1 is finished once something is. */
export function StageProgress() {
  const h = t.home;
  const { stage1, start, fits, next, begun } = useNext();
  const many = stage1.filter(Boolean).length;
  return (
    <div className="mt-7">
      {many > 0 && (
        <>
          <div className="flex gap-3" aria-hidden="true">
            {stage1.map((done, i) => (
              <StillAsking key={i} done={done} />
            ))}
          </div>
          <p className="mt-2.5 mb-5">{!next ? h.everyLesson : many < stage1.length ? h.stage1Done(many, stage1.length) : h.allDone}</p>
        </>
      )}
      <NextLesson />
      {!next && (
        <Link href="/my-research/" className="btn max-sm:w-full">
          <Peek />
          {h.seeWork}
        </Link>
      )}
      {next && !begun && (
        <p className="mt-3">
          {fits ? t.opening.why[start!.start!] : !isAnswered(start) && t.opening.offer}{' '}
          <button type="button" className="link inline band-link" onClick={askAgain}>
            {isAnswered(start) ? t.opening.change : t.opening.offerAction}
          </button>
        </p>
      )}
    </div>
  );
}
