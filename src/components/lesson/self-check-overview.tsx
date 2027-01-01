'use client';

import { scoreNames } from '#content/question-builder/lesson';
import { t } from '#words';
import type { Rubric, Score } from '@/lib/types';

type Props<C extends string> = { rubric: Rubric<C>; scores: Partial<Record<C, Score>>; onAgain?: () => void; onNext?: () => void };

/** The criteria side by side once each has a level, with one thing to do about each that is not at the top yet. It appears where the student is and moves nothing. */
export function SelfCheckOverview<C extends string>({ rubric, scores, onAgain, onNext }: Props<C>) {
  const s = t.selfCheck;
  const all = Object.keys(rubric) as C[];
  const ready = all.every((c) => scores[c]);
  return (
    <div role="status">
      {ready && (
        <section aria-labelledby="overview" className="panel cut tone-sky swap mt-12">
          <h2 id="overview" className="voice-3 text-3xl">
            {s.overview}
          </h2>
          <p className="mt-2 max-w-[66ch]">{s.overviewLead}</p>
          <dl className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3 md:has-[>:nth-child(4)]:grid-cols-2">
            {all.map((c) => {
              const level = scores[c]!;
              return (
                <div key={c}>
                  <dt className="font-semibold">{rubric[c].name}</dt>
                  <dd className="voice-3 font-head text-2xl leading-tight">{scoreNames[level][t.lang]}</dd>
                  <dd className="mt-2 text-base">{level === 4 ? s.best : rubric[c].tip}</dd>
                </div>
              );
            })}
          </dl>
          {(onAgain || onNext) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {onAgain && (
                <button type="button" className="btn btn-quiet max-sm:w-full" onClick={onAgain}>
                  {s.goWrite}
                </button>
              )}
              {onNext && (
                <button type="button" className="btn btn-quiet max-sm:w-full" onClick={onNext}>
                  {s.goLook}
                </button>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
