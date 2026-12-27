'use client';

import type { DraftOf } from '@/components/lesson/use-draft';
import { t } from '#words';
import { askRight } from '@/lib/missions';
import { checkNow, isFresh, valueOf } from '@/lib/missions/state';
import type { AskBlock } from '@/lib/missions/type';
import type { WorkDraft } from '@/lib/types';
import { MateSays } from './mate';
import { Rich } from './rich';
import { Verdict } from './verdict';

/** A question with one answer, or several. The answer says why; changing it opens the question again. */
export function AskTask({ block, draft, update, small }: DraftOf<WorkDraft> & { block: AskBlock; small?: boolean }) {
  const m = t.mission;
  const { id, question, text, many, options, who = 'linh' } = block;
  const value = valueOf(draft, id);
  const picked = value.split(',').filter(Boolean);
  const checked = isFresh(draft, id) && picked.length > 0;
  const right = checked && askRight(block, value);
  function pick(option: string) {
    const next = many ? options.map((o) => o.id).filter((x) => (x === option ? !picked.includes(x) : picked.includes(x))) : [option];
    update({ picks: { ...draft.picks, [id]: next.join(',') } });
  }
  const said = options.filter((o) => (many ? checked : checked && picked.includes(o.id)));
  const others = right && !many ? options.filter((o) => !picked.includes(o.id)) : [];
  const then = checked ? options.find((o) => picked.includes(o.id) && o.then)?.then : undefined;
  return (
    <div className="task">
      <fieldset id={id} tabIndex={-1}>
        <legend className={small ? 'text-lg leading-snug font-semibold' : 'voice-3 font-head text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]'}>{question}</legend>
        {text && (
          <p className="mt-2 max-w-[66ch]">
            <Rich text={text} />
          </p>
        )}
        {many && <p className="mt-2 text-base">{m.many}</p>}
        <div className="answers">
          {options.map((o) => (
            <label key={o.id} className="choice answer" data-said={checked && (picked.includes(o.id) || (right && o.right)) ? (o.right ? 'right' : 'wrong') : undefined}>
              <input type={many ? 'checkbox' : 'radio'} name={id} className="sr-only" checked={picked.includes(o.id)} onChange={() => pick(o.id)} />
              <span className="answer-box" aria-hidden="true" />
              <span>{o.text}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {!checked && (
        <button type="button" className="btn mt-5 max-sm:w-full" aria-disabled={picked.length === 0} onClick={() => picked.length > 0 && update(checkNow(draft, id))}>
          {m.check}
        </button>
      )}
      <Verdict right={checked ? right : null} words={many && checked && !right ? m.partly : undefined}>
        {many ? (
          <ul className="mt-2 grid gap-2">
            {said.map((o) => (
              <li key={o.id}>
                <strong className="font-semibold">{o.text}</strong> <Rich text={o.why} />
              </li>
            ))}
          </ul>
        ) : (
          said.map((o) => (
            <p key={o.id} className="mt-2 max-w-[70ch]">
              <Rich text={o.why} />
            </p>
          ))
        )}
        {!right && <p className="mt-2 text-base">{m.tryAgain}</p>}
      </Verdict>
      {others.length > 0 && (
        <details>
          <summary className="link">{m.whyNot}</summary>
          <ul className="mt-1 grid gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <strong className="font-semibold">{o.text}</strong> <Rich text={o.why} />
              </li>
            ))}
          </ul>
        </details>
      )}
      {then && (
        <MateSays who={who}>
          <p>
            <Rich text={then} />
          </p>
        </MateSays>
      )}
    </div>
  );
}
