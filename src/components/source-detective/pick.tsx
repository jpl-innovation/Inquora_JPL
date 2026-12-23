'use client';

import { useDeferredValue, useState, ViewTransition } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { groups, sourceList } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import { take } from '@/lib/sheet';
import type { SourceDraft, SourceGroup } from '@/lib/types';
import { toneOfSource } from './look';

type Years = keyof typeof t.sources.years;

/** The list of sources, narrowed by type and year. The student takes two. */
export function Pick({ draft, update }: DraftOf<SourceDraft>) {
  const s = t.sources;
  const [group, setGroup] = useState<SourceGroup | ''>('');
  const [years, setYears] = useState<Years | ''>('');
  const wanted = useDeferredValue(`${group}/${years}`); // the cards that stay glide to their new places
  const shown = sourceList.filter((x) => {
    const [kind, when] = wanted.split('/');
    return (!kind || x.group === kind) && (!when || x.year >= 2024 === (when === 'new'));
  });
  const full = draft.picked.length === 2;
  return (
    <section aria-labelledby="pick-title">
      <h2 id="pick-title" className="section-title">
        {s.pickTitle}
      </h2>
      <p className="mt-3 max-w-[66ch]">{s.madeUp}</p>
      <div className="mt-5 grid max-w-[44rem] gap-4 sm:grid-cols-2">
        <label className="font-semibold">
          {s.kind}
          <select className="field mt-1.5 font-normal" value={group} onChange={(e) => setGroup(e.target.value as SourceGroup | '')}>
            <option value="">{s.any}</option>
            {Object.entries(groups).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="font-semibold">
          {s.year}
          <select className="field mt-1.5 font-normal" value={years} onChange={(e) => setYears(e.target.value as Years | '')}>
            <option value="">{s.any}</option>
            {Object.entries(s.years).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <fieldset id="picked" tabIndex={-1} className="mt-5">
        <legend className="sr-only">{s.pickText}</legend>
        <p role="status" className="mb-3">
          {s.count(shown.length, draft.picked.length)} {full && s.full}
        </p>
        {shown.length === 0 && (
          <div className="panel cut tone-mint">
            <p>{s.none}</p>
            <button
              type="button"
              className="link"
              onClick={() => {
                setGroup('');
                setYears('');
              }}
            >
              {s.clear}
            </button>
          </div>
        )}
        <div className="source-list">
          {shown.map(({ id, kind, title, publisher, year }) => {
            const place = draft.picked.indexOf(id);
            return (
              <ViewTransition key={id} default="card">
                <label className={`source-card tone-${toneOfSource[id]}`}>
                  <span className="source-top">{kind}</span>
                  <span className="block p-4">
                    <span className="flex min-h-7 items-center gap-2.5">
                      <input type="checkbox" checked={place >= 0} disabled={full && place < 0} onChange={() => update(take(draft, id))} />
                      <span className="font-semibold">{place >= 0 ? s.source(place) : ''}</span>
                    </span>
                    <span className="voice-3 mt-2 block font-head text-[1.4rem] leading-[1.18]">{title}</span>
                    <span className="mt-3 block text-base">
                      {publisher}, {year}
                    </span>
                  </span>
                </label>
              </ViewTransition>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
