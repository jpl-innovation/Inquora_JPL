'use client';

import { t } from '#words';
import { scoreNames } from '#content/question-builder/lesson';
import type { Rubric, Score } from '@/lib/types';

type Scores<C extends string> = Partial<Record<C, Score>>;
type Props<C extends string> = { rubric: Rubric<C>; scores: Scores<C>; onChange: (scores: Scores<C>) => void };

/** Three criteria, four plain descriptions each. The student picks; nothing is picked for them. */
export function SelfCheck<C extends string>({ rubric, scores, onChange }: Props<C>) {
  return (
    <div id="scores" tabIndex={-1} className="grid gap-10">
      {(Object.keys(rubric) as C[]).map((c) => (
        <fieldset key={c}>
          <legend className="voice-3 font-head text-3xl">{rubric[c].name}</legend>
          <p className="text-soft">{rubric[c].meaning}</p>
          <div className="mt-4 grid gap-3 lg:grid-cols-4">
            {([1, 2, 3, 4] as Score[]).map((n) => (
              <label key={n} className="tile">
                <input type="radio" name={`score-${c}`} checked={scores[c] === n} onChange={() => onChange({ ...scores, [c]: n })} />
                <span>
                  <span className="block font-semibold">
                    {n}. <span lang="en">{scoreNames[n].en}</span>{' '}
                    {t.lang === 'vi' && <span className="block text-base font-normal text-soft">{scoreNames[n].vi}</span>}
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
