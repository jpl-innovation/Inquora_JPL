'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useStart } from '@/components/start/suggestion';
import { useInBrowser } from '@/components/ui/browser';
import { StillAsking } from '@/components/ui/still-asking';
import { milestones, stageTwo } from '#content/milestones';
import { t } from '#words';
import { askAgain, isAnswered, suggest } from '@/lib/start';
import { readLesson } from '@/lib/storage';

/** How much of Stage 1 is finished, and what to open next: the lesson that fits what the student said on the first visit, until it is done. */
export function StageProgress() {
  const h = t.home;
  const ready = useInBrowser();
  const done = useMemo(() => milestones.map(({ slug }) => ready && readLesson(slug).completedAt !== null), [ready]);
  const start = useStart();
  const wished = start && suggest(start)?.lesson;
  const fits = ready && wished && !readLesson(wished).completedAt ? [...milestones, ...stageTwo].find(({ slug }) => slug === wished) : undefined;
  const next = fits ?? milestones[done.indexOf(false)];
  return (
    <div className="mt-6">
      <div className="flex gap-3" aria-hidden="true">
        {done.map((is, i) => (
          <StillAsking key={i} done={is} />
        ))}
      </div>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-6">
        <span>{next ? h.stage1Done(done.filter(Boolean).length, done.length) : h.allDone}</span>
        <Link href={`/milestones/${next?.slug ?? 'research-report'}/`} className="link band-link">
          {next ? h.nextLesson(next.title) : h.toStage2}
        </Link>
      </p>
      <p>
        {fits ? t.opening.why[start!.start!] : !isAnswered(start) && t.opening.offer}{' '}
        <button type="button" className="link inline band-link" onClick={askAgain}>
          {isAnswered(start) ? t.opening.change : t.opening.offerAction}
        </button>
      </p>
    </div>
  );
}
