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
          <legend className="font-head text-2xl font-[640] [font-stretch:88%]">{rubric[c].name}</legend>
          <p className="text-soft">{rubric[c].meaning}</p>
          <div className="mt-3 grid lg:grid-cols-4 lg:gap-x-6">
            {([1, 2, 3, 4] as Score[]).map((n) => (
              <label key={n} className="flex min-h-11 gap-3 border-t-[1.5px] border-line py-3 leading-snug has-checked:border-t-[3px] has-checked:border-ink has-checked:pt-[10.5px]">
                <input type="radio" name={c} checked={draft.scores[c] === n} onChange={() => update({ scores: { ...draft.scores, [c]: n } })} />
                <span>
                  <span className="block font-semibold">
                    <span className={draft.scores[c] === n ? 'mark' : ''}>
                      {n}. <span lang="en">{scoreNames[n].en}</span>
                    </span>{' '}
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
