'use client';

import { useEffect, useRef, useState } from 'react';
import { QuestionBuilder } from '@/components/question-builder/question-builder';
import { Reflection } from '@/components/question-builder/reflection';
import { SelfCheck } from '@/components/question-builder/self-check';
import { SaveProblem } from '@/components/ui/save-problem';
import { t } from '@/i18n/vi';
import { goToPart } from '@/lib/focus';
import { isSaved, missing, toDraftAgain } from '@/lib/profile';
import { saveProfile } from '@/lib/save';
import type { InquiryProfile, QuestionDraft, WriteProblem } from '@/lib/types';

type Props = { record: InquiryProfile; onSaved: (record: InquiryProfile) => void; onCancel: () => void };

/** Edits a copy. The saved record only changes when the student saves. */
export function ProfileEdit({ record, onSaved, onCancel }: Props) {
  const e = t.edit;
  const [draft, setDraft] = useState(() => toDraftAgain(record));
  const [tried, setTried] = useState(false);
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const update = (change: Partial<QuestionDraft>) => setDraft((now) => ({ ...now, ...change }));
  const gaps = missing(draft, record.madeIn);
  const dirty = !isSaved(draft, record);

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
    const result = saveProfile(draft, record.madeIn, record.id);
    if (result.ok) onSaved(result.record);
    else setProblem(result.why);
  }

  return (
    <>
      <div className="page pt-6 pb-10">
        <h1 ref={title} tabIndex={-1} className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">
          {e.title}
        </h1>
        <label htmlFor="first" className="mt-6 block font-semibold">
          {e.firstLabel}
        </label>
        <textarea id="first" className="field mt-2 mb-8 max-w-[46rem]" rows={2} maxLength={300} value={draft.firstQuestion} onChange={(x) => update({ firstQuestion: x.target.value })} />
        <QuestionBuilder draft={draft} update={update} />
        <h2 className="mt-14 mb-6 text-3xl">{t.selfCheck.title}</h2>
        <SelfCheck draft={draft} update={update} />
        <h2 className="mt-14 mb-6 text-3xl">{t.reflection.title}</h2>
        <Reflection draft={draft} update={update} />
        {tried && gaps.length > 0 && (
          <div ref={list} tabIndex={-1} className="mt-10">
            <h2 className="text-xl">{t.save.missingTitle}</h2>
            <ul>
              {gaps.map((part) => (
                <li key={part}>
                  <button type="button" className="link" onClick={() => goToPart(part)}>
                    {t.save.missing[part]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-4 border-t-[1.5px] border-line pt-6">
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
