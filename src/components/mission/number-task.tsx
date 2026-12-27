'use client';

import type { DraftOf } from '@/components/lesson/use-draft';
import { t } from '#words';
import { toNumber } from '@/lib/data';
import { numberRight } from '@/lib/missions';
import { checkNow, isFresh, valueOf } from '@/lib/missions/state';
import type { NumberBlock } from '@/lib/missions/type';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';
import { Verdict } from './verdict';

/** A number to work out. Takes 6,5 and 6.5 alike, and shows how it is worked out after a try. */
export function NumberTask({ block, draft, update }: DraftOf<WorkDraft> & { block: NumberBlock }) {
  const m = t.mission;
  const { id, question, text, unit, how, why } = block;
  const value = valueOf(draft, id);
  const checked = isFresh(draft, id) && value !== '';
  const right = checked && numberRight(block, value);
  const ready = toNumber(value) !== null;
  return (
    <form
      className="task"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) update(checkNow(draft, id));
      }}
    >
      <label htmlFor={id} className="voice-3 block font-head text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">
        {question}
      </label>
      {text && (
        <p className="mt-2 max-w-[66ch]">
          <Rich text={text} />
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input id={id} className="field w-36!" inputMode="decimal" autoComplete="off" maxLength={12} value={value} aria-describedby={value && !ready ? `${id}-bad` : undefined} onChange={(e) => update({ picks: { ...draft.picks, [id]: e.target.value } })} />
        {unit && <span>{unit}</span>}
        {!checked && (
          <button type="submit" className="btn" aria-disabled={!ready}>
            {m.check}
          </button>
        )}
      </div>
      <p id={`${id}-bad`} className="mt-2 text-base empty:hidden">
        {value && !ready ? m.numberOnly : ''}
      </p>
      <Verdict right={checked ? right : null}>
        <p className="mt-2 max-w-[70ch]">
          <Rich text={right ? why : how} />
        </p>
      </Verdict>
    </form>
  );
}
