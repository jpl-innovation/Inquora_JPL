'use client';

import { ExercisePage } from '@/components/lesson/exercise-page';
import { theory } from '@/components/lesson/reading';
import { t } from '#words';
import { profiles } from '@/lib/save';
import { emptyDraft } from '@/lib/storage';
import { QuestionBuilder } from './question-builder';

export function TopicTreeExercise() {
  return (
    <ExercisePage work={profiles} title={t.simulation.title} tone="yellow" theory={theory} label={(draft) => draft.question} fresh={(draft) => ({ ...emptyDraft(), lang: draft.lang })} start="path">
      {(props) => <QuestionBuilder {...props} />}
    </ExercisePage>
  );
}
