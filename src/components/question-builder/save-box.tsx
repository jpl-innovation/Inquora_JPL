'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Cover, toneOf } from '@/components/art/cover';
import { SaveProblem } from '@/components/ui/save-problem';
import { t } from '@/i18n/vi';
import { isSaved, missing, type Missing } from '@/lib/profile';
import { findSaved, saveProfile } from '@/lib/save';
import type { InquiryProfile, QuestionDraft, Slot, WriteProblem } from '@/lib/types';

type Props = {
  draft: QuestionDraft;
  madeIn: Slot;
  savedId: string | null;
  onSaved: (record: InquiryProfile) => void;
  onFix: (part: Missing) => void;
  onNew: () => void;
};

export const profileUrl = (id: string) => `/my-research/view/?id=${encodeURIComponent(id)}`;

/** Lists what is still missing, saves, and says so only once the write has worked. */
export function SaveBox({ draft, madeIn, savedId, onSaved, onFix, onNew }: Props) {
  const s = t.save;
  const [record, setRecord] = useState(() => findSaved(savedId));
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const gaps = missing(draft, madeIn);
  const saved = record !== null && isSaved(draft, record);

  function save() {
    if (gaps.length) return list.current?.focus();
    const result = saveProfile(draft, madeIn, savedId);
    setProblem(result.ok ? null : result.why);
    if (!result.ok) return;
    setRecord(result.record);
    onSaved(result.record);
  }

  return (
    <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 md:grid-cols-[280px_minmax(0,1fr)]">
      <div>
        {gaps.length > 0 && (
          <div ref={list} tabIndex={-1} className="mb-6">
            <h2 className="text-xl">{s.missingTitle}</h2>
            <ul className="mt-1">
              {gaps.map((part) => (
                <li key={part}>
                  <button type="button" className="link" onClick={() => onFix(part)}>
                    {s.missing[part]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div role="status">
          {saved && (
            <p className="voice-3 font-head text-4xl leading-tight">
              <span className="mark sweep">{s.saved}</span>
            </p>
          )}
          {record && !saved && <p className="mb-3">{s.changed}</p>}
        </div>
        {saved ? (
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link className="btn" href={profileUrl(record.id)}>
              {s.view}
            </Link>
            <div>
              <button type="button" className="link" onClick={onNew}>
                {s.again}
              </button>
              <p className="text-base text-soft">{s.againNote}</p>
            </div>
          </div>
        ) : (
          <button type="button" className="btn" onClick={save}>
            {record ? s.update : s.button}
          </button>
        )}
        <SaveProblem why={problem} onRetry={save} />
      </div>
      <div aria-hidden="true" className="w-full max-w-[280px] md:order-first">
        <Cover tone={record ? toneOf(record.id) : 'yellow'} art="ask">
          <span className="voice-3 plate-question">{draft.question.trim() || '…'}</span>
          <span className="plate-line">{t.myResearch.kind}</span>
        </Cover>
      </div>
    </div>
  );
}
