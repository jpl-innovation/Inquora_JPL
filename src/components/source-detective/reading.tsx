'use client';

import { useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { Readable } from '@/components/ui/readable';
import { StillAsking } from '@/components/ui/still-asking';
import type { Theory } from '@/components/ui/theory-book';
import { useTips } from '@/components/ui/tips';
import { spoken } from '@/content/lesson-type';
import { credibility, goals, sourceTypes, video, words, type Credibility } from '#content/source-detective/lesson';
import { CRAAP, craap } from '#content/source-detective/sources';
import { t } from '#words';
import type { SourceDraft } from '@/lib/types';

/** The five letters, large, each with the question it asks. */
function Letters({ asks }: { asks?: boolean }) {
  return (
    <ul className={`letters ${asks ? 'with-asks' : ''}`}>
      {CRAAP.map((c) => (
        <li key={c}>
          <span aria-hidden="true" className="big">
            {c[0]!.toUpperCase()}
          </span>
          <div>
            <h3 lang="en" className="voice-3 text-2xl leading-none">
              {craap[c].name}
            </h3>
            <p className="mt-1 text-base">{craap[c].vi}</p>
            {asks && (
              <p className="mt-2 font-semibold">
                <Readable at={`craap:${c}`} />
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SourceIntro({ draft, update }: DraftOf<SourceDraft>) {
  const i = t.sourceIntro;
  const help = useTips('first-stop', i.firstTips, true);
  return (
    <>
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <p className="text-xl">{i.credibility}</p>
          <h2 className="mt-8 text-2xl">{i.lead}</h2>
          <ul className="mt-2 list-disc pl-5 marker:text-ink">
            {goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
        <div className="panel cut tone-sky self-start">
          <label htmlFor="first-stop" className="block voice-3 font-head text-3xl leading-tight">
            {i.firstLabel}
          </label>
          <p id="first-stop-hint" className="mt-2 text-base">
            {i.firstHint}
          </p>
          <textarea id="first-stop" {...help.box} className="field mt-3" rows={3} maxLength={300} placeholder={i.firstPlaceholder} value={draft.firstStop} onChange={(e) => update({ firstStop: e.target.value })} />
          {help.tips}
        </div>
      </div>
      <h2 className="section-title mt-14">{i.craap}</h2>
      <p className="mt-3 mb-6">{i.craapText}</p>
      <Letters />
    </>
  );
}

export function SourceConcepts() {
  const c = t.sourceConcepts;
  return (
    <>
      <h2 className="section-title">{c.types}</h2>
      <p className="mt-3 max-w-[66ch]">
        <Readable at="types" />
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {sourceTypes.map(({ term, vi, items, tone }) => (
          <li key={term} className={`panel cut tone-${tone}`}>
            <h3 lang="en" className="voice-3 text-3xl leading-none">
              {term}
            </h3>
            <p className="mt-2">{vi}</p>
            <ul className="mt-4 list-disc pl-5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4">
              <span className="block font-semibold">{c.use}</span>
              <Readable at={`type:${term}`} />
            </p>
          </li>
        ))}
      </ul>
      <h2 lang="en" className="section-title mt-14">
        {c.craap}
      </h2>
      <p className="mt-3 mb-6 max-w-[66ch]">
        <Readable at="craap" />
      </p>
      <Letters asks />
      <details className="mt-4">
        <summary className="link">{c.old}</summary>
        <p className="max-w-[66ch]">
          <Readable at="old" />
        </p>
      </details>
    </>
  );
}

const c = t.sourceConcepts;
export const theory: Theory = {
  texts: {
    ...spoken(video), types: c.typesNote, craap: c.craapNote, old: c.oldText,
    ...Object.fromEntries([...sourceTypes.map(({ term, use }) => [`type:${term}`, use]), ...CRAAP.map((id) => [`craap:${id}`, craap[id].ask])]),
  },
  words,
  body: <SourceConcepts />,
};

/** A handsome page and a plain one. Each check opens the same line on both. */
export function SourceCase() {
  const c = t.sourceCase;
  const [seen, setSeen] = useState<Partial<Record<Credibility, boolean>>>({});
  const all = credibility.every(({ id }) => seen[id]);
  return (
    <>
      <p className="max-w-[66ch]">{c.lead}</p>
      <fieldset className="mt-6">
        <legend className="font-semibold">{c.group}</legend>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {credibility.map(({ id, name, vi, ask }) => (
            <label key={id} className="tile max-sm:flex-col max-sm:gap-2">
              <input type="checkbox" checked={seen[id] ?? false} onChange={(e) => setSeen({ ...seen, [id]: e.target.checked })} />
              <span>
                <span lang="en" className="voice-3 block font-head text-xl leading-tight">
                  {name}
                </span>
                <span className="block text-base text-soft">{vi}</span>
                <span className="mt-1 block text-base">{ask}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        {(['shiny', 'plain'] as const).map((page) => (
          <article key={page} className={`web ${page}`}>
            <p className="web-bar">{c[page].site}</p>
            <div className="web-hero">
              <h2>{c[page].title}</h2>
            </div>
            <dl className="grid gap-4 p-5">
              {credibility.map((x) => (
                <div key={x.id} className="relative pl-[29px]">
                  <dt lang="en" className="font-semibold">
                    <span className="absolute left-0">
                      <StillAsking done={seen[x.id]} />
                    </span>
                    {x.name}
                  </dt>
                  <dd className="min-h-[1.6em]">{seen[x.id] ? <span className="mark sweep">{x[page]}</span> : <span aria-hidden="true" className="hidden-line" />}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <p role="status" className="mt-8 max-w-[60ch] text-xl font-semibold empty:hidden">
        {all ? c.turn : ''}
      </p>
    </>
  );
}
