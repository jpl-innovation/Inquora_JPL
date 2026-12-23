'use client';

import { CRAAP, craap, sources } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import { better, readings, type Reading } from '@/lib/sheet';
import type { SourceDraft } from '@/lib/types';
import { toneOfSource } from './look';

/** Where the student and INQUORA read a line differently, why, and one worked comparison. */
export function OurReading({ draft, onAgain }: { draft: SourceDraft; onAgain: (reading: Reading) => void }) {
  const s = t.sources;
  const all = readings(draft);
  const differ = all.filter((r) => !r.agrees);
  const agree = all.filter((r) => r.agrees);
  const best = better(draft.picked);
  const place = (r: Reading) => s.source(draft.picked.indexOf(r.id));
  return (
    <div className="mt-8">
      <p className="voice-3 font-head text-[clamp(1.9rem,1.4rem+2vw,3rem)] leading-[1.14]">
        <span className="mark">{s.same(agree.length, draft.picked.length * CRAAP.length)}</span>
      </p>
      <p className="mt-3">{s.oneWay}</p>

      {differ.length > 0 && (
        <>
          <h3 className="mt-10 text-2xl">{s.differ}</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 [&>:only-child]:col-span-full">
            {differ.map((r) => (
              <li key={r.id + r.criterion} className={`panel cut tone-${toneOfSource[r.id]}`}>
                <h4 className="voice-3 font-head text-2xl">
                  {place(r)}, <span lang="en">{craap[r.criterion].name}</span>
                </h4>
                <p className="mt-1 font-semibold">
                  {s.yours(r.yours)}. {s.ours(r.fair)}.
                </p>
                <p className="mt-2">{sources[r.id].clues[r.criterion].why}</p>
                <button type="button" className="link mt-1" onClick={() => onAgain(r)}>
                  {s.again}
                  <span className="sr-only">
                    : {place(r)}, {craap[r.criterion].name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {agree.length > 0 && (
        <details className="mt-6">
          <summary className="link">{s.agree(agree.length)}</summary>
          <dl className="mt-2 grid max-w-[76ch] gap-3">
            {agree.map((r) => (
              <div key={r.id + r.criterion}>
                <dt className="font-semibold">
                  {place(r)}, <span lang="en">{craap[r.criterion].name}</span>: {r.yours}/4
                </dt>
                <dd>{sources[r.id].clues[r.criterion].found}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      <h3 className="mt-10 text-2xl">{s.worked}</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {draft.picked.map((id, i) => (
          <div key={id} className="tile block p-5 sm:p-6">
            <h4 className="voice-3 font-head text-2xl leading-tight">
              {s.source(i)}: {sources[id].title}
            </h4>
            <dl className="mt-3 grid gap-3">
              {([[s.strength, 'strength'], [s.limit, 'limit']] as const).map(([label, key]) => (
                <div key={key}>
                  <dt className="font-semibold">{label}</dt>
                  <dd>{sources[id][key]}</dd>
                </div>
              ))}
              <div>
                <dt className="font-semibold">{s.use}</dt>
                <dd>{sources[id].use}.</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-[66ch] text-xl font-semibold">{s.ourChoice(s.source(draft.picked.indexOf(best)))}</p>
      <p className="mt-1 max-w-[66ch]">{draft.chosen === best ? s.sameChoice : s.otherChoice}</p>
    </div>
  );
}
