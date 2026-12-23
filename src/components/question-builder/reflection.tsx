'use client';

import { t } from '@/i18n/vi';
import type { DraftProps } from './question-builder';

/** The first question beside the final one, then what changed. */
export function Reflection({ draft, update }: DraftProps) {
  const r = t.reflection;
  const rows = [
    ['changed', 'reflection'],
    ['usefulTo', 'usefulTo'],
    ['helpUsed', 'helpUsed'],
  ] as const;
  return (
    <>
      <dl className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
        <div>
          <dt className="text-soft">{r.first}</dt>
          <dd className={draft.firstQuestion.trim() ? 'voice-0 font-head text-3xl leading-tight' : ''}>{draft.firstQuestion.trim() || r.noFirst}</dd>
        </div>
        <div>
          <dt className="text-soft">{r.now}</dt>
          <dd className={draft.question.trim() ? 'voice-3 font-head text-4xl leading-tight' : ''} lang={draft.question.trim() ? draft.lang : undefined}>
            {draft.question.trim() ? <span className="mark">{draft.question}</span> : r.noNow}
          </dd>
        </div>
      </dl>
      <div className="mt-10 grid max-w-[46rem] grid-cols-1 gap-7">
        {rows.map(([words, key]) => (
          <div key={key}>
            <label htmlFor={key} className="block font-semibold">
              {r[words].label}
            </label>
            <p id={`${key}-hint`} className="text-base text-soft">
              {r[words].hint}
            </p>
            <textarea id={key} aria-describedby={`${key}-hint`} className="field mt-2" rows={3} maxLength={1000} value={draft[key]} onChange={(e) => update({ [key]: e.target.value })} />
          </div>
        ))}
      </div>
    </>
  );
}
