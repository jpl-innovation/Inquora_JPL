'use client';

import { ExercisePage } from '@/components/lesson/exercise-page';
import { sources } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import { sheets } from '@/lib/save';
import { emptySources } from '@/lib/storage';
import { EvaluationTable } from './evaluation-table';

export function SourceExercise() {
  return (
    <ExercisePage work={sheets} title={t.sourceTitles.simulation} tone="green" label={({ chosen }) => (chosen ? sources[chosen].title : '')} fresh={emptySources} start="picked">
      {(props) => <EvaluationTable {...props} />}
    </ExercisePage>
  );
}
