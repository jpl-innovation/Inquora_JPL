'use client';

import { useRef, useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { StillAsking } from '@/components/ui/still-asking';
import { paper } from '#content/paper';
import { t } from '#words';
import { answeredRight, askOf, openedKey, type ExploreBlock, type ExplorePart } from '@/lib/missions/explore';
import { lastChecked, wasChecked } from '@/lib/missions/state';
import type { WorkDraft } from '@/lib/types';
import { AskTask } from './ask-task';
import { Rich } from './rich';

const COLUMNS = [['introduction', 'question', 'methods'], ['results'], ['discussion', 'conclusion', 'references']];

function Inside({ part }: { part: ExplorePart }) {
  return (
    <>
      {part.text.map((line) => (
        <p key={line}>
          <Rich text={line} />
        </p>
      ))}
      {part.chart && (
        <figure className="ex-chart">
          <figcaption>{part.chart.caption}</figcaption>
          <ul>
            {part.chart.bars.map((bar) => (
              <li key={bar.label}>
                <span>
                  {bar.label}: <strong>{bar.shown}</strong>
                </span>
                <span className="ex-bar" aria-hidden="true">
                  <span style={{ width: `${bar.value}%` }} />
                </span>
              </li>
            ))}
          </ul>
          <p>{part.chart.note}</p>
        </figure>
      )}
      {part.quote && (
        <figure className="ex-quote">
          <blockquote lang="en">“{part.quote}”</blockquote>
          <figcaption>{t.mission.explore.original}</figcaption>
        </figure>
      )}
    </>
  );
}

/** A paper or a poster to walk around in: each part opens to say what it is for, and asks one quick question. */
export function ExploreTask({ block, draft, update }: DraftOf<WorkDraft> & { block: ExploreBlock }) {
  const e = t.mission.explore;
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const { id, title, text, layout, parts } = block;
  const report = layout === 'report';
  const seen = (part: ExplorePart) => Boolean(draft.picks[openedKey(block, part)]);
  const right = (part: ExplorePart) => wasChecked(draft, askOf(block, part).id) && answeredRight(part, lastChecked(draft, askOf(block, part).id));
  const at = parts.findIndex((part) => part.id === open);
  const now = parts[at];

  function show(part: ExplorePart) {
    setOpen(part.id);
    if (!seen(part)) update({ picks: { ...draft.picks, [openedKey(block, part)]: 'yes' } });
    requestAnimationFrame(() => {
      const notes = root.current?.querySelector<HTMLElement>('.ex-notes');
      notes?.focus({ preventScroll: true });
      // In the paper the whole section comes to the top; beside the poster the notes only need to be in sight.
      if (report) return notes?.closest('section.ex-page')?.scrollIntoView({ block: 'start' });
      notes?.parentElement?.scrollTo(0, 0); // the last part may have been left scrolled down
      notes?.scrollIntoView({ block: 'nearest' });
    });
  }

  /** The state of a part, in words for a screen reader and as a mark for the eye. */
  const mark = (part: ExplorePart) => (
    <span className="ex-mark">
      {seen(part) && !right(part) && <span aria-hidden="true">{e.seenTag}</span>}
      <span className="sr-only">, {right(part) ? e.stateRight : seen(part) ? e.stateSeen : e.stateNew}</span>
      <StillAsking done={right(part)} />
    </span>
  );

  const notes = now && (
    <div key={now.id} className="ex-notes swap" tabIndex={-1} role="group" aria-label={now.name}>
      {!report && (
        <h3 className="voice-3 text-3xl leading-none">
          <span lang="en">{now.name}</span> <span className="font-body text-base font-normal">{now.vi}</span>
        </h3>
      )}
      <dl>
        {([[e.role, now.role], [e.well, now.well], [e.mistake, now.mistake]] as const).map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 font-semibold">{e.quick}</p>
      <AskTask block={askOf(block, now)} draft={draft} update={update} small />
      <div className="mt-5 flex flex-wrap justify-between gap-3">
        {at > 0 && (
          <button type="button" className="btn btn-quiet" onClick={() => show(parts[at - 1]!)}>
            {e.prev}
          </button>
        )}
        {at < parts.length - 1 && (
          <button type="button" className="btn btn-quiet ms-auto" onClick={() => show(parts[at + 1]!)}>
            {e.next}
          </button>
        )}
      </div>
    </div>
  );

  const area = (part: ExplorePart) => (
    <section key={part.id} className={`piece ex-area at-${part.id}`} data-open={open === part.id || undefined}>
      <h3>
        <button type="button" data-open-part={part.id} aria-pressed={open === part.id} onClick={() => show(part)}>
          <span lang="en">{part.name}</span>
          {mark(part)}
        </button>
      </h3>
      <Inside part={part} />
    </section>
  );

  return (
    <div ref={root} id={id} tabIndex={-1}>
      <h2 className="voice-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">{title}</h2>
      {text && (
        <p className="mt-2 max-w-[70ch]">
          <Rich text={text} />
        </p>
      )}
      <p role="status" className="mt-3 flex gap-3">
        <StillAsking done={parts.every(right)} />
        {e.progress(parts.filter(seen).length, parts.filter(right).length, parts.length)}
      </p>
      {report ? (
        <div className="explore ex-report">
          <nav aria-label={e.sections} className="ex-list">
            <ul>
              {parts.map((part) => (
                <li key={part.id}>
                  <button type="button" data-open-part={part.id} aria-pressed={open === part.id} onClick={() => show(part)}>
                    <span lang="en">{part.name}</span>
                    {mark(part)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ex-pages">
            {parts.map((part, i) => (
              <section key={part.id} className="page-sheet ex-page" data-open={open === part.id || undefined}>
                {i === 0 && (
                  <p lang="en" className="ex-title">
                    {paper.title}
                  </p>
                )}
                <h3 className="voice-3 text-2xl leading-tight">
                  <span lang="en" className={open === part.id ? 'mark' : ''}>
                    {part.name}
                  </span>{' '}
                  <span className="font-body text-base font-normal">{part.vi}</span>
                </h3>
                <Inside part={part} />
                {open === part.id && notes}
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className="explore ex-split">
          <div className="ex-frame">
            <div className="ex-poster">
              {parts.filter((p) => p.id === 'title' || p.id === 'authors').map(area)}
              <div className="ex-columns">
                {COLUMNS.map((column) => (
                  <div key={column[0]}>{parts.filter((p) => column.includes(p.id)).map(area)}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="page-sheet ex-side">{notes || <p className="text-xl">{e.start}</p>}</div>
        </div>
      )}
    </div>
  );
}
