'use client';

import { useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { useDrag } from '@/components/worksheet/zones';
import { t } from '#words';
import { orderOf } from '@/lib/missions';
import { checkNow, isFresh } from '@/lib/missions/state';
import type { OrderBlock } from '@/lib/missions/type';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';
import { Verdict } from './verdict';

/** Things to put in order, by dragging or with the two buttons on each. */
export function OrderTask({ block, draft, update }: DraftOf<WorkDraft> & { block: OrderBlock }) {
  const m = t.mission;
  const { id, title, text, items, answer, why } = block;
  const [said, setSaid] = useState('');
  const now = orderOf(draft, block);
  const value = now.join(',');
  const checked = isFresh(draft, id, value);
  const right = checked && value === answer.join(',');
  const textOf = (item: string) => items.find((x) => x.id === item)!.text;
  const keep = (next: string[]) => update({ picks: { ...draft.picks, [id]: next.join(',') } });
  function step(item: string, by: 1 | -1) {
    const from = now.indexOf(item);
    const next = now.filter((x) => x !== item);
    next.splice(from + by, 0, item);
    setSaid(m.nowAt(textOf(item), from + by + 1));
    keep(next);
  }
  const { grab } = useDrag((item, _zone, before) => {
    const next = now.filter((x) => x !== item);
    next.splice(before && before !== item ? next.indexOf(before) : next.length, 0, item);
    keep(next);
  });
  return (
    <div className="task">
      <h2 id={id} tabIndex={-1} className="voice-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">
        {title}
      </h2>
      {text && (
        <p className="mt-2 max-w-[66ch]">
          <Rich text={text} />
        </p>
      )}
      <ol data-zone={id} className="order">
        {now.map((item, i) => (
          <li key={item} {...grab(item)} data-said={checked ? (answer[i] === item ? 'right' : 'wrong') : undefined}>
            <span className="min-w-0 flex-1">{textOf(item)}</span>
            <button type="button" className="step-button" disabled={i === 0} onClick={() => step(item, -1)}>
              <span aria-hidden="true">{m.up}</span>
              <span className="sr-only">{m.moveUp(textOf(item))}</span>
            </button>
            <button type="button" className="step-button" disabled={i === now.length - 1} onClick={() => step(item, 1)}>
              <span aria-hidden="true">{m.down}</span>
              <span className="sr-only">{m.moveDown(textOf(item))}</span>
            </button>
          </li>
        ))}
      </ol>
      <p role="status" className="sr-only">
        {said}
      </p>
      {!checked && (
        <button type="button" className="btn mt-5 max-sm:w-full" onClick={() => update({ picks: { ...checkNow(draft, id, value).picks, [id]: value } })}>
          {m.check}
        </button>
      )}
      <Verdict right={checked ? right : null} words={right ? undefined : m.orderNotYet(now.filter((item, i) => answer[i] === item).length, now.length)}>
        <p className="mt-2 max-w-[70ch]">
          <Rich text={why} />
        </p>
      </Verdict>
    </div>
  );
}
