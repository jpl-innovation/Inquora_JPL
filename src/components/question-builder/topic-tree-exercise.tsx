'use client';

import { useState } from 'react';
import { SaveProblem } from '@/components/ui/save-problem';
import { t } from '@/i18n/vi';
import { goToPart } from '@/lib/focus';
import { readExercise, writeExercise } from '@/lib/storage';
import type { ExerciseProgress } from '@/lib/types';
import { QuestionBuilder } from './question-builder';
import { SaveBox } from './save-box';
import { useDraft } from './use-draft';

/** The lesson's exercise on its own, with its own draft and progress. */
export function TopicTreeExercise() {
  const { draft, update, reset, problem, retry } = useDraft('exercise');
  const [progress, setProgress] = useState(readExercise);
  function note(next: ExerciseProgress) {
    setProgress(next);
    writeExercise(next);
  }
  return (
    <>
      <div className="page pt-6 pb-16">
        <h1 className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">{t.simulation.title}</h1>
        <div className="mt-4">
          <QuestionBuilder draft={draft} update={update} />
        </div>
        <section aria-labelledby="save" className="mt-14 border-t-[1.5px] border-line pt-7">
          <h2 id="save" className="text-2xl">
            {t.save.exerciseTitle}
          </h2>
          <p className="mt-1 mb-6 max-w-[66ch]">{t.save.exerciseLead}</p>
          <SaveBox
            draft={draft}
            madeIn="exercise"
            savedId={progress.savedId}
            onSaved={(record) => note({ savedId: record.id, finishedAt: progress.finishedAt ?? record.updatedAt })}
            onFix={goToPart}
            onNew={() => {
              reset();
              note({ ...progress, savedId: null });
              window.scrollTo(0, 0);
              goToPart('path');
            }}
          />
        </section>
      </div>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
