'use client';

import { useMemo } from 'react';
import { useInBrowser } from '@/components/ui/browser';
import { t } from '#words';
import { readExercise } from '@/lib/storage';
import type { ExerciseId } from '@/lib/types';

export function ExerciseDone({ id }: { id: ExerciseId }) {
  const ready = useInBrowser();
  const done = useMemo(() => ready && readExercise(id).finishedAt !== null, [ready, id]);
  return done ? (
    <p className="mb-4">
      <span className="mark sweep">{t.simulationList.done}</span>
    </p>
  ) : null;
}
