'use client';

import { useEffect, useRef, useState } from 'react';
import { t } from '#words';
import { loadBackup, makeBackup, MOST, readBackup, type Loading } from '@/lib/backup';
import { titleOf } from '@/lib/record';
import type { SavedOutput } from '@/lib/types';

const today = () => new Date().toLocaleDateString('sv-SE'); // 2026-12-27, in the student's own time

function Titles({ label, records }: { label: string; records: SavedOutput[] }) {
  if (!records.length) return null;
  return (
    <>
      <h4 className="mt-4 font-body text-base font-semibold">{label}</h4>
      <ul className="mt-1 list-disc pl-5">
        {records.map((r) => (
          <li key={r.id} className="wrap-anywhere">
            <span lang="en">{t.works[r.kind].name}</span>: <span lang={titleOf(r).lang}>{titleOf(r).text.slice(0, 160)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The student's work as a file: to keep, or to open in another browser. */
export function CarryWork({ why, onLoaded }: { why?: string; onLoaded: () => void }) {
  const c = t.carry;
  const [said, setSaid] = useState('');
  const [plan, setPlan] = useState<Loading | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const found = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (plan) found.current?.focus();
  }, [plan]);

  function download() {
    const text = makeBackup();
    if (!text) return setSaid(c.nothing);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    link.download = `inquora-${today()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000); // a phone may still be asking where to put it
    setSaid(c.downloaded);
  }
  async function open(chosen: File | undefined) {
    if (!chosen) return;
    setSaid('');
    const next = chosen.size > MOST * 4 ? null : readBackup(await chosen.text().catch(() => ''));
    setPlan(next?.items.size ? next : null);
    if (!next) setSaid(c.notOurs);
    else if (!next.items.size) setSaid(next.kept.length ? c.onlyKept(next.kept.map((kind) => t.works[kind].name).join(', ')) : c.already);
  }
  function add() {
    const result = loadBackup(plan!);
    if (!result.ok) return setSaid(c.failed[result.why]);
    setPlan(null);
    setSaid(c.loaded);
    onLoaded();
  }

  return (
    <section aria-labelledby="carry" className="mt-16">
      <h2 id="carry" className="section-title">
        {c.title}
      </h2>
      {why && <p className="mt-3 max-w-[66ch]">{why}</p>}
      <p className="mt-3 max-w-[66ch]">{c.text}</p>
      <div className="mt-5 flex flex-wrap gap-4">
        <button type="button" className="btn btn-quiet max-sm:w-full" onClick={download}>
          {c.download}
        </button>
        <button type="button" className="btn btn-quiet max-sm:w-full" onClick={() => file.current?.click()}>
          {c.load}
        </button>
        <input
          ref={file}
          type="file"
          accept=".json,application/json"
          aria-label={c.load}
          hidden
          onChange={(e) => {
            void open(e.target.files?.[0]);
            e.target.value = ''; // so the same file can be chosen again
          }}
        />
      </div>
      <p role="status" className="mt-3 max-w-[66ch] font-semibold empty:hidden">
        {said}
      </p>
      {plan && (
        <div className="panel cut tone-sky swap mt-6">
          <h3 ref={found} tabIndex={-1} className="voice-3 text-3xl">
            {c.found}
          </h3>
          <Titles label={c.added} records={plan.added} />
          <Titles label={c.copies} records={plan.copies} />
          <ul className="mt-4 grid max-w-[66ch] gap-1">
            {plan.same > 0 && <li>{c.same(plan.same)}</li>}
            {plan.drafts > 0 && <li>{c.drafts(plan.drafts)}</li>}
            {plan.kept.length > 0 && <li>{c.kept(plan.kept.map((kind) => t.works[kind].name).join(', '))}</li>}
            {plan.unread > 0 && <li>{c.unread(plan.unread)}</li>}
          </ul>
          <p className="mt-4 max-w-[66ch]">{c.safe}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" className="btn" onClick={add}>
              {c.add}
            </button>
            <button type="button" className="link" onClick={() => setPlan(null)}>
              {c.cancel}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
