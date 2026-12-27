'use client';

import { useState, type ReactNode } from 'react';
import { Readable } from '@/components/ui/readable';
import { StillAsking } from '@/components/ui/still-asking';
import type { Part } from '#content/stage-two/sample';
import { t } from '#words';
import type { ToolProps } from './path-frame';

type Props = ToolProps & { parts: Part[]; prefix: string; note: string; layout: 'as-report' | 'as-poster'; head?: ReactNode; extra?: Record<string, ReactNode> };

function About({ part }: { part: Part }) {
  const p = t.project;
  return (
    <div className="swap">
      <h3 className="voice-3 text-3xl leading-none">
        <span lang="en">{part.name}</span> <span className="font-body text-base font-normal">{part.vi}</span>
      </h3>
      <p className="mt-4 text-base">{p.role}</p>
      <p className="text-lg leading-snug font-semibold">{part.role}</p>
      <p className="mt-4 text-base">{p.needs}</p>
      <ul className="list-disc pl-5 marker:text-ink">
        {part.needs.map((need) => (
          <li key={need}>{need}</li>
        ))}
      </ul>
      <p className="mt-4 text-base">{p.notice}</p>
      <p>{part.notice}</p>
    </div>
  );
}

/** A sample to take apart: press a part of it to read what that part is for. */
export function Explorer({ draft, update, parts, prefix, note, layout, head, extra }: Props) {
  const p = t.project;
  const [open, setOpen] = useState<string | null>(null);
  const seen = (id: string) => Boolean(draft.picks[`${prefix}:${id}`]);
  const now = parts.find(({ id }) => id === open);
  return (
    <>
      <p className="max-w-[70ch]">{note}</p>
      <p role="status" className="mt-3 flex gap-3">
        <StillAsking done={parts.every(({ id }) => seen(id))} />
        {p.seen(parts.filter(({ id }) => seen(id)).length, parts.length)}
      </p>
      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className={`page-sheet take-apart ${layout}`}>
          {head}
          {parts.map((part) => (
            <section key={part.id} className={`piece at-${part.id}`} data-open={open === part.id || undefined}>
              <h3>
                <button
                  type="button"
                  aria-pressed={open === part.id}
                  onClick={() => {
                    setOpen(part.id);
                    if (!seen(part.id)) update({ picks: { ...draft.picks, [`${prefix}:${part.id}`]: 'yes' } });
                  }}
                >
                  <span lang="en">{part.name}</span>
                  <StillAsking done={seen(part.id)} />
                </button>
              </h3>
              {part.text.map((text, i) => (
                <p key={text}>
                  <Readable at={`part:${part.id}:${i}`} />
                </p>
              ))}
              {extra?.[part.id]}
              {open === part.id && (
                <div className="panel cut tone-yellow mt-4 lg:hidden">
                  <About part={part} />
                </div>
              )}
            </section>
          ))}
        </div>
        <aside aria-live="polite" className="panel cut tone-yellow max-lg:hidden lg:sticky lg:top-6">
          {now ? <About key={now.id} part={now} /> : <p className="text-xl">{p.look}</p>}
        </aside>
      </div>
    </>
  );
}
