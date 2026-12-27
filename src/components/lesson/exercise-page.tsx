'use client';

import { useState, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { Band } from '@/components/ui/band';
import { TheoryBook, type Theory } from '@/components/ui/theory-book';
import { SaveProblem } from '@/components/ui/save-problem';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import type { Work } from '@/lib/save';
import { readExercise, writeExercise } from '@/lib/storage';
import type { ExerciseProgress, SavedOutput } from '@/lib/types';
import { SaveBox } from './save-box';
import { useDraft, type DraftOf } from './use-draft';

type Props<D, R extends SavedOutput, G extends string> = {
  work: Work<D, R, G>;
  title: string;
  tone: Tone;
  theory: Theory;
  label: (draft: D) => string;
  fresh: (draft: D) => D;
  start: string; // the part a new round begins at
  children: (props: DraftOf<D>) => ReactNode;
};

/** A lesson's exercise on its own, with its own draft and progress. */
export function ExercisePage<D, R extends SavedOutput, G extends string>({ work, title, tone, theory, label, fresh, start, children }: Props<D, R, G>) {
  const { draft, update, replace, problem, retry } = useDraft(work, 'exercise');
  const [progress, setProgress] = useState(() => readExercise(work.exercise));
  function note(next: ExerciseProgress) {
    setProgress(next);
    writeExercise(work.exercise, next);
  }
  return (
    <>
      <Band tone="green" book={work.exercise}>
        <h1>{title}</h1>
      </Band>
      <div className="page pt-6 pb-16">
        {children({ draft, update })}
        <section aria-labelledby="save" className="mt-16">
          <h2 id="save" className="section-title">
            {t.works[work.kind].exerciseTitle}
          </h2>
          <p className="mt-1 mb-6 max-w-[66ch]">{t.save.exerciseLead}</p>
          <SaveBox
            work={work}
            draft={draft}
            label={label(draft)}
            tone={tone}
            madeIn="exercise"
            savedId={progress.savedId}
            onSaved={(record) => note({ savedId: record.id, finishedAt: progress.finishedAt ?? record.updatedAt })}
            onFix={goToPart}
            onNew={() => {
              replace(fresh(draft));
              note({ ...progress, savedId: null });
              window.scrollTo({ top: 0, behavior: 'instant' });
              goToPart(start, 'instant');
            }}
          />
        </section>
      </div>
      <TheoryBook page={work.lesson} theory={theory} />
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
