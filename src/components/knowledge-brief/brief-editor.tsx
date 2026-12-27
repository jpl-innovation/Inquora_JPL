'use client';

import { useState } from 'react';
import { Board } from '@/components/evidence-challenge/evidence-workspace';
import type { DraftOf } from '@/components/lesson/use-draft';
import { CopyButton } from '@/components/ui/copy-button';
import { StillAsking } from '@/components/ui/still-asking';
import { Note } from '@/components/worksheet/note';
import { choose } from '@/components/worksheet/reading';
import { RefLine } from '@/components/worksheet/ref-line';
import { Part, WriteArea } from '@/components/worksheet/write-area';
import { Place, useDrag, Zones } from '@/components/worksheet/zones';
import { findings, themes } from '#content/knowledge-brief/lesson';
import { question, sources } from '#content/source-detective/sources';
import { t } from '#words';
import { authorsOf, cites, inText, sortRefs } from '@/lib/citation';
import { causeWord, copiedRuns, sourceBySource } from '@/lib/hints';
import { listSaved } from '@/lib/storage';
import type { SourceId, WorkDraft } from '@/lib/types';
import { briefSources } from '@/lib/worksheet';

const IDS = Object.keys(findings) as SourceId[];
const parts = ['topic', 'findings', 'support', 'takeaways'] as const;

/** Three sources become notes, the notes become groups, and the groups become one short piece of writing. */
export function BriefEditor(props: DraftOf<WorkDraft>) {
  const { draft, update } = props;
  const b = t.brief;
  const on = briefSources(draft);
  const theme = choose(props, 'theme');
  const drag = useDrag((id, zone) => theme(id, zone));
  const [weighed] = useState(() => new Set(listSaved().records.flatMap((r) => (r.kind === 'source-sheet' ? r.picked : []))));
  const at = (id: string) => draft.picks[`theme:${id}`] || undefined;
  const text = (key: string) => draft.texts[key]?.trim() ?? '';
  const cards = on.map((id) => ({ id, short: sources[id].title }));
  const refs = sortRefs(on.map((id) => findings[id].ref));
  const body = parts.map(text).join('\n');
  const uncited = refs.filter((ref) => !cites(body, ref)).map((ref) => authorsOf(ref)[0]!.family);
  const cause = causeWord(`${text('findings')} ${text('takeaways')}`);

  return (
    <>
      <Board label={b.board} note={t.lang === 'vi' ? question.vi : undefined}>
        {question.en}
      </Board>

      <Part id="sources-part" title={b.sourcesTitle} text={b.sourcesText} first>
        <fieldset id="sources" tabIndex={-1} className="mt-6">
          <legend className="sr-only">{b.sourcesTitle}</legend>
          <div className="source-list">
            {IDS.map((id) => {
              const { kind, year, title, publisher } = sources[id];
              const picked = on.includes(id);
              return (
                <label key={id} className="tile flex-col gap-2">
                  <input type="checkbox" checked={picked} disabled={!picked && on.length === 3} onChange={() => update({ picks: { ...draft.picks, [`on:${id}`]: picked ? '' : 'yes' } })} />
                  <span className="text-base">
                    {kind}, {year}
                  </span>
                  <span className="voice-3 font-head text-2xl leading-tight">{title}</span>
                  <span className="mt-auto text-base">{publisher}</span>
                  {weighed.has(id) && <span className="text-base font-semibold">{b.weighed}</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
        <p role="status" className="mt-4">
          {b.picked(on.length)} {on.length === 3 && b.full}
        </p>
      </Part>

      {on.length === 3 && (
        <>
          <Part id="points-part" title={b.pointsTitle} text={b.pointsText}>
            <ul id="points" tabIndex={-1} className="mt-6 grid gap-4 lg:grid-cols-3">
              {on.map((id) => {
                const { found, data } = findings[id];
                const run = copiedRuns(`${found} ${data}`, text(`point:${id}`))[0];
                return (
                  <li key={id} className="judge grid content-start gap-y-5 lg:row-span-4 lg:grid-rows-subgrid">
                    <h3 className="voice-3 text-2xl leading-tight">{sources[id].title}</h3>
                    <blockquote className="bg-mint p-4">
                      <p>{found}</p>
                      <p className="mt-2 text-base">{data}</p>
                    </blockquote>
                    <WriteArea {...props} id={`point:${id}`} ask={b.point} rows={3}>
                      {run && <Note>{b.copied(run)}</Note>}
                    </WriteArea>
                    <WriteArea {...props} id={`data:${id}`} ask={b.data} rows={2} />
                  </li>
                );
              })}
            </ul>
          </Part>

          <Part id="themes-part" title={b.themesTitle} text={b.themesText}>
            <div id="themes" tabIndex={-1} role="group" aria-labelledby="themes-part-title" className="mt-6">
              <Zones cards={cards} zones={themes} placed={at} drag={drag} className="three" />
              <ul className="mt-4 grid gap-4 lg:grid-cols-3">
                {on.map((id) => (
                  <li key={id} className="judge flex flex-col">
                    <h3 className="text-lg leading-snug">{sources[id].title}</h3>
                    {text(`point:${id}`) && <p className="mt-2 text-base wrap-anywhere">{text(`point:${id}`)}</p>}
                    <div className="mt-auto">
                      <Place name={`theme-${id}`} card={sources[id].title} zones={themes} value={at(id)} onPick={(zone) => theme(id, zone)} />
                    </div>
                    {at(id) && <p className="mt-3 text-base">{themes.find((x) => x.id === at(id))!.meaning}</p>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2">
              <WriteArea {...props} id="same" ask={b.same} rows={3} />
              <WriteArea {...props} id="differ" ask={b.differ} rows={3} />
            </div>
          </Part>

          <Part id="write-part" title={b.writeTitle} text={b.writeText}>
            <div className="mt-6 grid grid-cols-1 items-start gap-x-10 gap-y-10 lg:grid-cols-2">
              <div className="grid grid-cols-1 gap-7">
                <details open className="border-b-2 border-ink pb-3">
                  <summary className="link">{b.useCitations}</summary>
                  <ul className="mt-1 grid gap-1">
                    {refs.map((ref) => {
                      const cite = inText(ref).parenthetical;
                      return (
                        <li key={cite} className="grid items-start gap-x-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                          <span className="py-2">{cite}</span>
                          <CopyButton text={cite} label={t.citation.copy} done={t.citation.copied} failed={t.citation.failed} plain />
                        </li>
                      );
                    })}
                  </ul>
                </details>
                {parts.map((key) => (
                  <WriteArea key={key} {...props} id={key} ask={b[key]} rows={key === 'topic' ? 3 : 5} max={2000}>
                    {key === 'findings' && sourceBySource(text(key), refs.map((ref) => authorsOf(ref)[0]!.family)) && <Note>{b.list}</Note>}
                  </WriteArea>
                ))}
                {body.trim() && (
                  <div role="status">
                    <Note done={!uncited.length}>{uncited.length ? b.notCited(uncited.join(', ')) : b.allCited}</Note>
                    {cause && <Note>{b.cause(cause)}</Note>}
                  </div>
                )}
              </div>
              <article aria-label={b.preview} className="page-sheet lg:sticky lg:top-6">
                <p className="flex gap-2 text-base text-soft">{b.preview}</p>
                {parts.map((key) => (
                  <section key={key} className="mt-5">
                    <h3 lang="en" className="voice-3 text-2xl">
                      {b[key].label}
                    </h3>
                    <p className="mt-1 whitespace-pre-line wrap-anywhere">
                      {text(key) || (
                        <span className="flex gap-2.5 text-soft">
                          <StillAsking />
                          {b.blank}
                        </span>
                      )}
                    </p>
                  </section>
                ))}
                <section className="mt-5">
                  <h3 lang="en" className="voice-3 text-2xl">
                    References
                  </h3>
                  {refs.map((ref) => (
                    <RefLine key={ref.title} item={ref} />
                  ))}
                  <p className="mt-3 text-base text-soft">{b.references}</p>
                </section>
              </article>
            </div>
          </Part>
        </>
      )}
    </>
  );
}
