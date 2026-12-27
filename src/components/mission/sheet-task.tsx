'use client';

import type { DraftOf } from '@/components/lesson/use-draft';
import { t } from '#words';
import { show } from '@/lib/data';
import { cellKey, cellRight, near, read, type SheetBlock, type SheetCell } from '@/lib/missions/sheet';
import { checkNow, isFresh } from '@/lib/missions/state';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';
import { Verdict } from './verdict';

type Props = DraftOf<WorkDraft> & { block: SheetBlock };

/** A table of practice data, and answer cells that take a formula. */
export function SheetTask({ block, draft, update }: Props) {
  const w = t.mission.sheet;
  const { id, title, text, note, head, rows, cells } = block;
  const letters = head.map((_, i) => String.fromCharCode(65 + i));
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
      <div className="sheet-desk">
        <div>
          <p className="font-semibold">{note}</p>
          <div className="sheet-scroll" tabIndex={0} role="region" aria-label={note}>
            <table className="sheet-grid">
              <thead>
                <tr>
                  <td />
                  {letters.map((letter) => (
                    <th key={letter} scope="col">
                      {letter}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[head, ...rows].map((row, i) => (
                  <tr key={i}>
                    <th scope="row">{i + 1}</th>
                    {row.map((v, j) => (
                      <td key={j} className={i ? undefined : 'font-semibold'}>
                        {typeof v === 'number' ? show(v, 2) : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <details>
            <summary className="link">{w.help}</summary>
            <ul className="mt-2 grid gap-1">
              {w.helpList.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
          <div className="mt-3 grid gap-6">
            {cells.map((cell) => (
              <Cell key={cell.id} cell={cell} block={block} draft={draft} update={update} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Cell({ cell, block, draft, update }: Props & { cell: SheetCell }) {
  const w = t.mission.sheet;
  const key = cellKey(block, cell);
  const input = draft.texts[key] ?? '';
  const ready = input.trim() !== '';
  const checked = isFresh(draft, key, input) && ready;
  const got = checked ? read(input, block.rows) : null;
  const right = checked && cellRight(cell, input, block.rows);
  let said = '';
  if (got && 'error' in got) said = w.errors[got.error];
  else if (got && !right) {
    const slip = cell.percent && near(got.value * 100, cell.answer) ? w.hundred : (cell.slips?.find(([value]) => near(value, got.value))?.[1] ?? cell.how);
    said = `${w.gives(show(got.value, 2))} ${slip}`;
  } else if (got) said = `${w.gives(show(got.value, 2))} ${cell.why}${got.refs ? '' : ` ${w.byHand}`}`;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) update(checkNow(draft, key, input));
      }}
    >
      <label htmlFor={key} className="block font-semibold">
        {cell.label}
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <input id={key} className="field sheet-input" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={100} placeholder="=" value={input} onChange={(e) => update({ texts: { ...draft.texts, [key]: e.target.value } })} />
        {!checked && (
          <button type="submit" className="btn" aria-disabled={!ready} aria-label={w.checkCell(cell.label)}>
            {t.mission.check}
          </button>
        )}
      </div>
      <Verdict right={checked ? right : null}>
        <p className="mt-2 max-w-[70ch]">
          <Rich text={said} />
        </p>
      </Verdict>
    </form>
  );
}
