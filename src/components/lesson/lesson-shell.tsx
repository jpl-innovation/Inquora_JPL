'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '@/i18n/vi';
import { goToPart } from '@/lib/focus';
import { isStep } from '@/lib/lesson';
import { readLesson, STEPS, writeLesson } from '@/lib/storage';
import type { LessonProgress, MilestoneSlug, StepId } from '@/lib/types';

/** Where the student is in a lesson, how to move, and how long the lesson has been open. */
export function useLesson(slug: MilestoneSlug, name: string, titles: Record<StepId, string>) {
  const asked = useSearchParams().get('step');
  const [progress, setProgress] = useState(() => readLesson(slug));
  const latest = useRef(progress);
  const step = isStep(asked) ? asked : progress.step;
  const shown = useRef(step);
  const goal = useRef<string | null>(null); // a part of the next step to open it at

  function note(change: Partial<LessonProgress>) {
    latest.current = { ...latest.current, ...change };
    setProgress(latest.current);
    writeLesson(slug, latest.current);
  }
  function go(to: StepId, part?: string) {
    goal.current = part ?? null;
    window.history.pushState(null, '', `?step=${to}`);
  }

  useEffect(() => {
    // shortcut: counts any time the tab is visible, add an idle check if the numbers look too high
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      latest.current = { ...latest.current, seconds: latest.current.seconds + 15 };
      writeLesson(slug, latest.current);
    }, 15_000);
    return () => clearInterval(timer);
  }, [slug]);

  useEffect(() => {
    document.title = `${titles[step]} | ${name} | INQUORA`;
    if (!asked) window.history.replaceState(null, '', `?step=${step}`); // so the Back button can return here
    // Remembers the step to come back to, however the student got here.
    latest.current = { ...latest.current, step };
    writeLesson(slug, latest.current);
    if (shown.current === step) return;
    shown.current = step;
    if (goal.current) goToPart(goal.current);
    else {
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
    goal.current = null;
  }, [step, asked, slug, titles, name]);

  return { title: titles[step], step, go, progress, note };
}

type Props = { lesson: ReturnType<typeof useLesson>; tone: Tone; done: StepId[]; children: ReactNode };

/** The frame of every lesson: the step tabs, the title, Back and Next. */
export function LessonShell({ lesson: { title, step, go, progress, note }, tone, done, children }: Props) {
  const s = t.shell;
  const index = STEPS.indexOf(step);
  const next = STEPS[index + 1];
  function jump(event: MouseEvent, to: StepId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // let the browser open a new tab
    event.preventDefault();
    go(to);
  }
  return (
    <>
      <div data-band={tone} className={`band lesson-top tone-${tone}`}>
        <div className="page">
          <nav aria-label={s.tracker}>
            <p className="mb-2.5 font-semibold lg:hidden">{s.where(index + 1, STEPS.length, t.steps[step])}</p>
            <ol className="tabs">
              {STEPS.map((id) => (
                <li key={id}>
                  <a href={`?step=${id}`} onClick={(e) => jump(e, id)} aria-current={id === step ? 'step' : undefined} className="tab">
                    <StillAsking done={done.includes(id)} />
                    <span className="max-lg:sr-only">
                      {t.steps[id]}
                      {done.includes(id) && <span className="sr-only">, {s.done}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <h1 tabIndex={-1}>{title}</h1>
        </div>
      </div>

      <div className="page pt-9 pb-14">
        <div>{children}</div>
        <div className="mt-12 flex items-center justify-between gap-4">
          {index > 0 ? (
            <button type="button" className="btn btn-quiet" onClick={() => go(STEPS[index - 1]!)}>
              {s.back}
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (!progress.read.includes(step)) note({ read: [...progress.read, step] });
                go(next);
              }}
            >
              {s.next}
            </button>
          ) : (
            <Link href="/home/" className="link">
              {s.home}
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
