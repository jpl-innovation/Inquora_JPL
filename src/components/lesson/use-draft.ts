'use client';

import { useState } from 'react';
import type { Work } from '@/lib/save';
import type { SavedOutput, Slot, WriteProblem } from '@/lib/types';

export type DraftOf<D> = { draft: D; update: (change: Partial<D>) => void };

/** Work in progress, written to the browser on every change. If a write fails the work stays here for a retry. */
export function useDraft<D, R extends SavedOutput, G extends string>(work: Work<D, R, G>, slot: Slot) {
  // shortcut: two tabs with the same lesson overwrite each other, listen to `storage` events if students do that
  const [first] = useState(() => work.read(slot));
  const [draft, setDraft] = useState(first.value);
  const [problem, setProblem] = useState<WriteProblem | null>(first.blocked ? 'blocked' : null);

  function replace(next: D) {
    setDraft(next);
    const result = work.write(slot, next);
    setProblem(result.ok ? null : result.why);
  }
  return { draft, problem, replace, update: (change: Partial<D>) => replace({ ...draft, ...change }), retry: () => replace(draft) };
}
