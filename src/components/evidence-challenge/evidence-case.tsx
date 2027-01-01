'use client';

import { useState } from 'react';
import { Chart } from '@/components/worksheet/chart';
import { Judge } from '@/components/worksheet/judge';
import { guesses, linkKinds, linkOrCause, months, worked } from '#content/evidence-challenge/lesson';
import { t } from '#words';

const bars = (key: 'ice' | 'burn' | 'sun') => months.map((month) => ({ name: month.name, value: month[key], n: 1 }));

/** Ice cream and sunburn rise together. The student looks for what stands behind both. */
export function EvidenceCase() {
  const e = t.evidence;
  const [guess, setGuess] = useState('');
  const [said, setSaid] = useState<Record<string, string>>({});
  const found = guess === 'third';
  return (
    <>
      <p className="max-w-[66ch]">{e.caseLead}</p>
      <p className="mt-3 max-w-[66ch] text-base">{e.caseData}</p>
      <div className={`mt-8 grid gap-4 ${found ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
        <div className="judge">
          <Chart bars={bars('ice')} x={e.months} y={e.ice} />
        </div>
        <div className="judge">
          <Chart bars={bars('burn')} x={e.months} y={e.burn} />
        </div>
        {found && (
          <div className="judge swap">
            <Chart bars={bars('sun')} x={e.months} y={e.sun} />
          </div>
        )}
      </div>
      <fieldset className="mt-10">
        <legend className="text-2xl font-semibold">{e.caseAsk}</legend>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {guesses.map(({ id, name }) => (
            <label key={id} className="tile">
              <input type="radio" name="guess" checked={guess === id} onChange={() => setGuess(id)} />
              <span className="font-semibold">{name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div role="status" className="mt-6 text-lg">
        {guess && (
          <p key={guess} className="swap max-w-[66ch]">
            {guesses.find(({ id }) => id === guess)!.meaning}
          </p>
        )}
      </div>
      {found && (
        <div className="swap">
          <p className="panel cut tone-yellow mt-8 text-xl">{e.caseTurn}</p>
          <h3 className="mt-12 text-2xl">{e.caseWorked}</h3>
          <dl className="mt-6 grid gap-4 md:grid-cols-6 md:[&>:nth-child(-n+3)]:col-span-2 md:[&>:nth-child(n+4)]:col-span-3">
            {worked.map(({ term, text }) => (
              <div key={term} className="judge">
                <dt lang="en" className="voice-3 font-head text-2xl leading-none">
                  {term}
                </dt>
                <dd className="mt-3">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <section aria-labelledby="link-or-cause-title" className="mt-14">
        <h3 id="link-or-cause-title" className="text-2xl">
          {e.linkTitle}
        </h3>
        <p className="mt-2 max-w-[66ch]">{e.linkText}</p>
        <Judge id="link-or-cause" label={e.linkTitle} items={linkOrCause} kinds={linkKinds} picked={(id) => said[id]} onPick={(id, kind) => setSaid({ ...said, [id]: kind })} />
      </section>
    </>
  );
}
