'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { Band } from '@/components/ui/band';
import { Gaps } from '@/components/ui/gaps';
import { SaveProblem } from '@/components/ui/save-problem';
import { t } from '@/i18n/vi';
import { goToPart } from '@/lib/focus';
import { save as keep, type Work } from '@/lib/save';
import type { SavedOutput, WriteProblem } from '@/lib/types';

type Props<D, R extends SavedOutput, G extends string> = {
  work: Work<D, R, G>;
  record: R;
  onSaved: (record: R) => void;
  onCancel: () => void;
  children: (props: DraftOf<D>) => ReactNode;
};

/** Edits a copy. The saved record only changes when the student saves. */
export function RecordEdit<D, R extends SavedOutput, G extends string>({ work, record, onSaved, onCancel, children }: Props<D, R, G>) {
  const e = t.edit;
  const w = t.works[work.kind];
  const [draft, setDraft] = useState(() => work.toDraft(record));
  const [tried, setTried] = useState(false);
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const update = (change: Partial<D>) => setDraft((now) => ({ ...now, ...change }));
  const gaps = work.gaps(draft, record.madeIn);
  const dirty = !work.same(draft, record);

  useEffect(() => title.current?.focus(), []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    // Links inside the site do not trigger beforeunload.
    const ask = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a[href]:not([href^="#"])');
      if (link && !window.confirm(e.leave)) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', ask, true);
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.removeEventListener('click', ask, true);
    };
  }, [dirty, e.leave]);
  useEffect(() => {
    if (tried) list.current?.focus();
  }, [tried]);

  function save() {
    if (gaps.length) {
      setTried(true);
      return list.current?.focus();
    }
    const result = keep(work, draft, record.madeIn, record.id);
    if (result.ok) onSaved(result.record);
    else setProblem(result.why);
  }

  return (
    <>
      <Band tone="mint">
        <h1 ref={title} tabIndex={-1}>
          {e.title(w.name)}
        </h1>
      </Band>
      <div className="page pb-10">
        {children({ draft, update })}
        {tried && gaps.length > 0 && <Gaps ref={list} title={t.save.missingTitle} gaps={gaps} words={w.missing as Record<G, string>} onFix={goToPart} className="mt-10" />}
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" className="btn" onClick={save}>
            {e.save}
          </button>
          <button type="button" className="btn btn-quiet" onClick={onCancel}>
            {e.cancel}
          </button>
        </div>
      </div>
      <SaveProblem why={problem} onRetry={save} />
    </>
  );
}
