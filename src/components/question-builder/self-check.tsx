'use client';

import { rubric, scoreNames } from '@/content/question-builder/lesson';
import { criteria } from '@/lib/profile';
import type { Score } from '@/lib/types';
import type { DraftProps } from './question-builder';

/** Three criteria, four plain descriptions each. The student picks; nothing is picked for them. */
export function SelfCheck({ draft, update }: DraftProps) {
  return (
    <div id="scores" tabIndex={-1} className="grid gap-10">
      {criteria.map((c) => (
        <fieldset key={c}>
          <legend className="voice-3 font-head text-3xl">{rubric[c].name}</legend>
          <p className="text-soft">{rubric[c].meaning}</p>
          <div className="mt-4 grid gap-3 lg:grid-cols-4">
            {([1, 2, 3, 4] as Score[]).map((n) => (
              <label key={n} className="tile">
                <input type="radio" name={c} checked={draft.scores[c] === n} onChange={() => update({ scores: { ...draft.scores, [c]: n } })} />
                <span>
                  <span className="block font-semibold">
                    {n}. <span lang="en">{scoreNames[n].en}</span>{' '}
                    <span className="block text-base font-normal text-soft">{scoreNames[n].vi}</span>
                  </span>
                  <span className="mt-1 block text-base">{rubric[c].levels[n]}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
