'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { arts, Cover, toneOf, type Tone } from '@/components/art/cover';
import { Gaps } from '@/components/ui/gaps';
import { TabOnly } from '@/components/ui/permission';
import { SaveProblem } from '@/components/ui/save-problem';
import { Opens } from '@/components/ui/turn';
import { t } from '#words';
import { findSaved, save as keep, type Work } from '@/lib/save';
import type { SavedOutput, Slot, WriteProblem } from '@/lib/types';

type Props<D, R extends SavedOutput, G extends string> = {
  work: Work<D, R, G>;
  draft: D;
  /** What the new notebook's label will say, and its colour until it has one of its own. */
  label: string;
  tone: Tone;
  madeIn: Slot;
  savedId: string | null;
  words?: Record<string, string>; // names of the missing parts, when they are not in the site's own words
  missing?: string; // the line above them, when the usual one does not say where they are
  onSaved: (record: R) => void;
  onFix: (part: G) => void;
  onNew: () => void;
};

export const recordUrl = (id: string) => `/my-research/view/?id=${encodeURIComponent(id)}`;

/** Lists what is still missing, saves, and says so only once the write has worked. */
export function SaveBox<D, R extends SavedOutput, G extends string>({ work, draft, label, tone, madeIn, savedId, words, missing, onSaved, onFix, onNew }: Props<D, R, G>) {
  const s = t.save;
  const w = t.works[work.kind];
  const [record, setRecord] = useState(() => findSaved(work, savedId));
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const gaps = work.gaps(draft, madeIn);
  const saved = record !== null && work.same(draft, record);

  function save() {
    if (gaps.length) return list.current?.focus();
    const result = keep(work, draft, madeIn, savedId);
    setProblem(result.ok ? null : result.why);
    if (!result.ok) return;
    setRecord(result.record);
    onSaved(result.record);
  }

  return (
    <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 md:grid-cols-[280px_minmax(0,1fr)]">
      <div>
        {gaps.length > 0 && <Gaps ref={list} title={missing ?? s.missingTitle} gaps={gaps} words={(words ?? w.missing) as Record<G, string>} onFix={onFix} className="mb-6" />}
        <div role="status">
          {saved && (
            <p className="voice-3 font-head text-4xl leading-tight">
              <span className="mark sweep">{s.saved(w.name)}</span>
            </p>
          )}
          {saved && <TabOnly className="mt-3" />}
          {record && !saved && <p className="mb-3">{s.changed}</p>}
        </div>
        {saved ? (
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link className="btn" href={recordUrl(record.id)}>
              {s.view(w.name)}
            </Link>
            <div>
              <button type="button" className="link" onClick={onNew}>
                {w.again}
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
      <div aria-hidden="true" className={`w-full max-w-[280px] md:order-first ${saved ? 'landed' : ''}`}>
        <Opens name={record?.id ?? 'new'}>
          <Cover tone={record ? toneOf(record.id) : tone} art={arts[work.kind]}>
            <span className="voice-3 plate-question">{label.trim() || '…'}</span>
            <span className="plate-line">{w.name}</span>
          </Cover>
        </Opens>
      </div>
    </div>
  );
}
