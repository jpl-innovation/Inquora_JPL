'use client';

import { useState } from 'react';
import { emptyDraft, readDraft, writeDraft } from '@/lib/storage';
import type { QuestionDraft, Slot, WriteProblem } from '@/lib/types';

/** Work in progress, written to the browser on every change. If a write fails the work stays here for a retry. */
export function useDraft(slot: Slot) {
  // shortcut: two tabs with the same lesson overwrite each other, listen to `storage` events if students do that
  const [first] = useState(() => readDraft(slot));
  const [draft, setDraft] = useState(first.value);
  const [problem, setProblem] = useState<WriteProblem | null>(first.blocked ? 'blocked' : null);

  function keep(next: QuestionDraft) {
    setDraft(next);
    const result = writeDraft(slot, next);
    setProblem(result.ok ? null : result.why);
  }
  return {
    draft,
    problem,
    update: (change: Partial<QuestionDraft>) => keep({ ...draft, ...change }),
    retry: () => keep(draft),
    reset: () => keep({ ...emptyDraft(), lang: draft.lang }),
  };
}
