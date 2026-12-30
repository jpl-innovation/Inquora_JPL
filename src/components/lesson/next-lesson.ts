'use client';

import { useMemo } from 'react';
import { useStart } from '@/components/start/suggestion';
import { useInBrowser } from '@/components/ui/browser';
import { milestones, stageTwo } from '#content/milestones';
import { keptSteps } from '@/lib/lesson';
import { suggest } from '@/lib/start';
import { emptyLesson, readLesson, stepsOf } from '@/lib/storage';
import type { MilestoneSlug } from '@/lib/types';

const all = [...milestones, ...stageTwo];

function progressOf(slug: MilestoneSlug, ready: boolean) {
  const steps = stepsOf(slug).filter((id) => id !== 'lessons');
  const lesson = ready ? readLesson(slug) : emptyLesson(steps);
  const done = ready ? keptSteps(slug, lesson) : [];
  return { steps, lesson, done, fresh: done.length === 0 && [steps[0], 'lessons'].includes(lesson.step), finished: lesson.completedAt !== null };
}

/** How far a student is in one lesson. Shows a new student's version until saved progress can be read. */
export function useProgress(slug: MilestoneSlug) {
  const ready = useInBrowser();
  return useMemo(() => progressOf(slug, ready), [ready, slug]);
}

/** The one lesson to open next: one already begun, then what fits the answers of the first visit, then the first one that is not done. None when all are. */
export function useNext() {
  const ready = useInBrowser();
  const start = useStart();
  const { open, begun, stage1 } = useMemo(() => {
    const at = all.map(({ slug }) => progressOf(slug, ready));
    const open = all.filter((_, i) => !at[i]!.finished);
    return { open, begun: open.filter((l) => !at[all.indexOf(l)]!.fresh), stage1: at.slice(0, milestones.length).map((l) => l.finished) };
  }, [ready]);
  const wished = start && suggest(start)?.lesson;
  const from = begun.length ? begun : open;
  const fits = from.find(({ slug }) => ready && slug === wished);
  return { start, fits, next: fits ?? from[0], begun: begun.length > 0, stage1 };
}
