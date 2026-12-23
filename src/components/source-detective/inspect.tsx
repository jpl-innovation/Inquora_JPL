'use client';

import { useState } from 'react';
import { Glide } from '@/components/ui/glide';
import { StillAsking } from '@/components/ui/still-asking';
import { CRAAP, craap, sources } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import type { Craap, Ratings, Score, SourceId } from '@/lib/types';
import { toneOfSource } from './look';

type Props = { id: SourceId; place: number; ratings: Ratings; start?: Craap; onRate: (criterion: Craap, score: Score) => void };

/** One source as a page to read. The bar asks a question, the student finds the line that answers it, then rates that line. */
export function Inspect({ id, place, ratings, start, onRate }: Props) {
  const s = t.sources;
  const { kind, title, publisher, order, clues } = sources[id];
  const [look, setLook] = useState<Craap | null>(() => start ?? CRAAP.find((c) => !ratings[c]) ?? null);
  const [open, setOpen] = useState<Craap | null>(start ?? null);
  const [wrong, setWrong] = useState(false);

  function press(line: Craap) {
    const right = line === look || ratings[line] !== undefined;
    setWrong(!right);
    if (right) setOpen(line);
  }
  function rate(line: Craap, score: Score) {
    onRate(line, score);
    setLook(CRAAP.find((c) => c !== line && !ratings[c]) ?? null);
    setWrong(false);
  }
  const say = wrong ? s.wrong : look && look === open ? (ratings[look] ? '' : s.found) : look ? s.tap : '';

  return (
    <section aria-labelledby={`${id}-name`} className={`inspect tone-${toneOfSource[id]}`}>
      <div className="ask-bar">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <h3 id={`${id}-name`} className="voice-3 text-2xl">
            {s.source(place)}
          </h3>
          <div className="letters-row glides">
            <ul aria-label={s.letters} className="flex gap-1.5">
              {CRAAP.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    className={`letter ${ratings[c] ? 'rated' : ''}`}
                    aria-pressed={look === c}
                    onClick={() => {
                      setLook(c);
                      setOpen(ratings[c] ? c : null);
                      setWrong(false);
                    }}
                  >
                    <span aria-hidden="true">{c[0]!.toUpperCase()}</span>
                    <span className="sr-only">
                      <span lang="en">{craap[c].name}</span>, {ratings[c] ? `${ratings[c]}/4` : s.unrated}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <Glide at='[aria-pressed="true"]' now={look} />
          </div>
        </div>
        <p key={look} className="swap mt-2 text-lg leading-snug font-semibold">
          {look ? (
            <>
              <span lang="en">{craap[look].name}:</span> {craap[look].ask}
            </>
          ) : (
            s.allFound
          )}
        </p>
        <p role="status" className="mt-1 text-base empty:hidden">
          {say}
        </p>
      </div>
      <div className="paper">
        <p className="source-top">{publisher}</p>
        <div className="px-3 pt-4 pb-3 sm:px-5">
          <p className="pl-1 text-base">{s.fake(kind)}</p>
          <p className="voice-3 mt-1 mb-3 pl-1 font-head text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-[1.12]">{title}</p>
          <ul className="grid gap-1">
            {order.map((c) => {
              const score = ratings[c];
              const known = score !== undefined || open === c;
              return (
                <li key={c}>
                  <button type="button" id={`line-${id}-${c}`} className="line" aria-expanded={known ? open === c : undefined} onClick={() => press(c)}>
                    <span className="gutter">
                      {known ? (
                        <>
                          <span aria-hidden="true" className="voice-3 font-head text-3xl leading-none">
                            {c[0]!.toUpperCase()}
                          </span>
                          <span className="sr-only">{craap[c].name}</span>
                        </>
                      ) : (
                        <StillAsking />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className={known ? 'mark sweep' : ''}>{clues[c].text}</span>
                      {score && (
                        <span className="block text-base font-semibold">
                          {score}/4 {s.rates[score]}
                        </span>
                      )}
                    </span>
                  </button>
                  {open === c && (
                    <fieldset className="rate">
                      <legend className="mb-2 text-base font-semibold">{s.rate(craap[c].name)}</legend>
                      {([1, 2, 3, 4] as Score[]).map((n) => (
                        <label key={n}>
                          <input type="radio" className="sr-only" name={`${id}-${c}`} checked={score === n} onChange={() => rate(c, n)} />
                          <span className="voice-3 font-head text-2xl leading-none">{n}</span>
                          <span className="text-base">{s.rates[n]}</span>
                        </label>
                      ))}
                    </fieldset>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
