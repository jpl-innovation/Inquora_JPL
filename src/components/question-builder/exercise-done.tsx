'use client';

import { useMemo } from 'react';
import { useInBrowser } from '@/components/ui/browser';
import { t } from '@/i18n/vi';
import { readExercise } from '@/lib/storage';

export function ExerciseDone() {
  const ready = useInBrowser();
  const done = useMemo(() => ready && readExercise().finishedAt !== null, [ready]);
  return done ? (
    <p className="mt-3">
      <span className="mark">{t.simulationList.done}</span>
    </p>
  ) : null;
}
