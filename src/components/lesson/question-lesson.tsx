'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AiGuide } from '@/components/question-builder/ai-guide';
import { QuestionBuilder } from '@/components/question-builder/question-builder';
import { Reflection } from '@/components/question-builder/reflection';
import { SaveBox } from '@/components/question-builder/save-box';
import { SelfCheck } from '@/components/question-builder/self-check';
import { useDraft } from '@/components/question-builder/use-draft';
import { SaveProblem } from '@/components/ui/save-problem';
import { StillAsking } from '@/components/ui/still-asking';
import { topics } from '@/content/question-builder/topics';
import { t } from '@/i18n/vi';
import { classAsks } from '@/lib/class';
import { goToPart } from '@/lib/focus';
import { doneSteps, isStep, stepOf } from '@/lib/lesson';
import { readLesson, STEPS, writeLesson } from '@/lib/storage';
import type { LessonProgress, StepId } from '@/lib/types';
import { CaseStudy, Concepts, Intro, Video } from './reading';

const SLUG = 'question-builder';
const titles: Record<StepId, string> = {
  intro: t.intro.title,
  video: t.video.title,
  concepts: t.concepts.title,
  'case-study': t.caseStudy.title,
  simulation: t.simulation.title,
  'self-assessment': t.selfCheck.title,
  reflection: t.reflection.title,
  save: t.save.title,
};

/** Where the student is in the lesson, and how long the lesson has been open. */
function useProgress() {
  const [progress, setProgress] = useState(() => readLesson(SLUG));
  const latest = useRef(progress);
  function note(change: Partial<LessonProgress>) {
    latest.current = { ...latest.current, ...change };
    setProgress(latest.current);
    writeLesson(SLUG, latest.current);
  }
  /** Remembers the step to come back to, however the student got there. */
  const visit = useCallback((step: StepId) => {
    latest.current = { ...latest.current, step };
    writeLesson(SLUG, latest.current);
  }, []);
  useEffect(() => {
    // shortcut: counts any time the tab is visible, add an idle check if the numbers look too high
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      latest.current = { ...latest.current, seconds: latest.current.seconds + 15 };
      writeLesson(SLUG, latest.current);
    }, 15_000);
    return () => clearInterval(timer);
  }, []);
  return { progress, note, visit };
}

export function QuestionLesson() {
  const asked = useSearchParams().get('step');
  const { draft, update, reset, problem, retry } = useDraft('lesson');
  const { progress, note, visit } = useProgress();
  const step = isStep(asked) ? asked : progress.step;
  const index = STEPS.indexOf(step);
  const done = doneSteps(progress, draft);
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);
  const part = useRef<string | null>(null); // a field to open the next step at

  useEffect(() => {
    document.title = `${titles[step]} | The Question Builder | INQUORA`;
    if (!asked) window.history.replaceState(null, '', `?step=${step}`); // so the Back button can return here
    visit(step);
    if (shown.current === step) return;
    shown.current = step;
    if (part.current) goToPart(part.current);
    else {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    }
    part.current = null;
  }, [step, asked, visit]);

  function go(to: StepId) {
    window.history.pushState(null, '', `?step=${to}`);
  }
  function jump(event: MouseEvent, to: StepId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // let the browser open a new tab
    event.preventDefault();
    go(to);
  }
  function startAgain() {
    reset();
    note({ savedId: null });
    go('intro');
  }

  const s = t.shell;
  const props = { draft, update };
  const next = STEPS[index + 1];
  const open = classAsks(draft, topics).filter((x) => x !== null);

  return (
    <>
      <div data-band="yellow" className="band lesson-top tone-yellow">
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
          <h1 ref={heading} tabIndex={-1}>
            {titles[step]}
          </h1>
        </div>
      </div>

      <div className="page pt-9 pb-14">
        <div>
          {step === 'intro' && <Intro {...props} />}
          {step === 'video' && <Video />}
          {step === 'concepts' && <Concepts />}
          {step === 'case-study' && <CaseStudy />}
          {step === 'simulation' && <QuestionBuilder {...props} />}
          {step === 'self-assessment' && (
            <>
              <p className="max-w-[66ch]">{t.selfCheck.lead}</p>
              {draft.question.trim() ? (
                <div className="panel cut tone-ink my-8">
                  <h2 className="font-body text-base font-normal">{t.selfCheck.yours}</h2>
                  <p lang={draft.lang} className="voice-3 mt-1 font-head text-[clamp(1.8rem,1.3rem+2vw,2.9rem)] leading-[1.14]">
                    {draft.question}
                  </p>
                  {open.length > 0 && <p className="mt-4 max-w-[66ch] text-base">{t.selfCheck.classNote(open.join(' '))}</p>}
                </div>
              ) : (
                <div className="my-8">
                  <p>{t.selfCheck.noQuestion}</p>
                  <button type="button" className="link" onClick={() => go('simulation')}>
                    {t.selfCheck.goWrite}
                  </button>
                </div>
              )}
              <SelfCheck {...props} />
              <AiGuide draft={draft} />
            </>
          )}
          {step === 'reflection' && <Reflection {...props} />}
          {step === 'save' && (
            <>
              <p className="mb-8 max-w-[66ch]">{t.save.lead}</p>
              <SaveBox
                draft={draft}
                madeIn="lesson"
                savedId={progress.savedId}
                onSaved={(record) => note({ savedId: record.id, completedAt: progress.completedAt ?? record.updatedAt })}
                onFix={(gap) => {
                  part.current = gap;
                  go(stepOf(gap));
                }}
                onNew={startAgain}
              />
            </>
          )}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          {index > 0 ? (
            <button type="button" className="btn btn-quiet" onClick={() => go(STEPS[index - 1]!)}>
              {s.back}
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button type="button" className="btn" onClick={() => {
                if (!progress.read.includes(step)) note({ read: [...progress.read, step] });
                go(next);
              }}>
              {s.next}
            </button>
          ) : (
            <Link href="/home/" className="link">
              {s.home}
            </Link>
          )}
        </div>
      </div>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
