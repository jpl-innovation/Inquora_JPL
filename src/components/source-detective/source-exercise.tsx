'use client';

import { ExercisePage } from '@/components/lesson/exercise-page';
import { sources } from '#content/source-detective/sources';
import { t } from '#words';
import { sheets } from '@/lib/save';
import { emptySources } from '@/lib/storage';
import { EvaluationTable } from './evaluation-table';
import { theory } from './reading';

export function SourceExercise() {
  return (
    <ExercisePage work={sheets} title={t.sourceTitles.simulation} tone="green" theory={theory} label={({ chosen }) => (chosen ? sources[chosen].title : '')} fresh={emptySources} start="picked">
      {(props) => <EvaluationTable {...props} />}
    </ExercisePage>
  );
}
