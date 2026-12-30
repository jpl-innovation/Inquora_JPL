'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { addTransitionType, startTransition, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { Glide } from '@/components/ui/glide';
import { Reading } from '@/components/ui/readable';
import { StillAsking } from '@/components/ui/still-asking';
import { TheoryBook, type Theory } from '@/components/ui/theory-book';
import { Opens, Turn } from '@/components/ui/turn';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import { isPath, PATHS, readLesson, stepsOf, writeLesson } from '@/lib/storage';
import type { LessonProgress, MilestoneSlug, StepId } from '@/lib/types';

/** Where the student is in a lesson, how to move, and how long the lesson has been open. */
export function useLesson(slug: MilestoneSlug, name: string, titles: Partial<Record<StepId, string>>) {
  const steps = stepsOf(slug);
  const asked = useSearchParams().get('step');
  const [progress, setProgress] = useState(() => readLesson(slug));
  const latest = useRef(progress);
  const step = steps.find((id) => id === asked) ?? (isPath(slug) ? 'lessons' : progress.step);
  const shown = useRef(step);
  const goal = useRef<string | null>(null); // a part of the next step to open it at

  function note(change: Partial<LessonProgress>) {
    latest.current = { ...latest.current, ...change };
    setProgress(latest.current);
    writeLesson(slug, latest.current);
  }
  function go(to: StepId, part?: string) {
    goal.current = part ?? null;
    startTransition(() => {
      if (steps.indexOf(to) < steps.indexOf(step)) addTransitionType('back');
      window.history.pushState(null, '', `?step=${to}`);
    });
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

  // Before the new step is painted, so that it slides in at the top of the page.
  useLayoutEffect(() => {
    document.title = titles[step] === name ? `${name} | INQUORA` : `${titles[step]} | ${name} | INQUORA`;
    if (!asked) window.history.replaceState(null, '', `?step=${step}`); // so the Back button can return here
    // Remembers the step to come back to, however the student got here.
    if (step !== 'lessons') latest.current = { ...latest.current, step };
    writeLesson(slug, latest.current);
    if (shown.current === step) return;
    shown.current = step;
    if (goal.current) goToPart(goal.current, 'instant');
    else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
    goal.current = null;
  }, [step, asked, slug, titles, name]);

  return { slug, title: titles[step]!, step, go, progress, note };
}

/** Pressed with a key held down: the browser opens a new tab by itself. */
export const opensElsewhere = (event: MouseEvent) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

type Props = { lesson: ReturnType<typeof useLesson>; tone: Tone; done: StepId[]; theory: Theory; children: ReactNode };

const READ: StepId[] = ['read', 'concepts', ...Object.values(PATHS).flat().filter((id) => id !== 'lessons' && id !== 'finish')];
const NO_BOOK: StepId[] = ['lessons', 'read', 'practise', 'look-back', 'intro', 'concepts', 'case-study', 'self-assessment', 'reflection', 'save', 'finish']; // every other step is practice

/** The frame of every lesson: the step tabs, the title, Back and Next. */
export function LessonShell({ lesson: { slug, title, step, go, progress, note }, tone, done, theory, children }: Props) {
  const s = t.shell;
  const steps = stepsOf(slug);
  const index = steps.indexOf(step);
  const next = steps[index + 1];
  function jump(event: MouseEvent, to: StepId) {
    if (opensElsewhere(event)) return;
    event.preventDefault();
    go(to);
  }
  return (
    <>
      <Opens name={slug}>
        <div data-band={tone} className={`band lesson-top tone-${tone}`}>
          <div className="page">
            <nav aria-label={s.tracker}>
              <p className="mb-2.5 font-semibold lg:hidden">{isPath(slug) ? t.steps[step] : s.where(index + 1, steps.length, t.steps[step])}</p>
              <div className="tabs glides">
                <ol className="flex w-full gap-1">
                  {steps.map((id) => (
                    <li key={id}>
                      <a href={`?step=${id}`} onClick={(e) => jump(e, id)} aria-current={id === step ? 'step' : undefined} className="tab">
                        {id === 'lessons' ? (
                          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6">
                            <path d="M2 4h16M2 10h16M2 16h16" />
                          </svg>
                        ) : (
                          <StillAsking done={done.includes(id)} />
                        )}
                        <span className="max-lg:sr-only">
                          {t.steps[id]}
                          {done.includes(id) && <span className="sr-only">, {s.done}</span>}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
                <Glide at="[aria-current]" now={step} />
              </div>
            </nav>
            <h1 tabIndex={-1}>
              <span key={step} className="rise block">
                {title}
              </span>
            </h1>
          </div>
        </div>
      </Opens>

      <div className="page pt-9 pb-14">
        <Turn id={step}>
          <Reading page={slug} texts={theory.texts} tool={READ.includes(step)}>
            {children}
          </Reading>
        </Turn>
        <div className="mt-12 flex items-center justify-between gap-4">
          {index > 0 ? (
            <button type="button" className="btn btn-quiet" onClick={() => go(steps[index - 1]!)}>
              {s.back}
            </button>
          ) : (
            <span />
          )}
          {step === 'lessons' ? null : next ? (
            <button
              type="button"
              className={`btn ${step === 'practise' && !done.includes(step) ? 'btn-quiet' : ''}`} // the practice itself is the one to press
              onClick={() => {
                if (!progress.read.includes(step)) note({ read: [...progress.read, step] });
                go(next);
              }}
            >
              {s.next}
            </button>
          ) : (
            <Link href="/home/" transitionTypes={['back']} className="link">
              {s.home}
            </Link>
          )}
        </div>
      </div>
      {!NO_BOOK.includes(step) && <TheoryBook page={slug} theory={theory} />}
    </>
  );
}
