'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { t } from '#words';
import { watchAnswer } from '@/lib/keep';
import { rawStart, readStart } from '@/lib/storage';
import type { Start } from '@/lib/types';

/** What the student said on the first visit, also when it is said on this very page. Null while the page is built and when nobody asked. */
export function useStart(): Start | null {
  const raw = useSyncExternalStore(watchAnswer, rawStart, () => '');
  return useMemo(() => (raw ? readStart() : null), [raw]);
}

/** Between the two stages on Home: why Stage 2 is there, for the work this student has to do. */
export function Bridge() {
  const work = useStart()?.work;
  return (work && t.opening.bridge[work]) || t.home.bridgeText;
}
