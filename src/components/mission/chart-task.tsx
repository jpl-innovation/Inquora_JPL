'use client';

import { useEffect, useRef, useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { t } from '#words';
import { show, ticks } from '@/lib/data';
import { chartNow, drawing, partRight, picksOf, rightPicks, type ChartBlock, type Drawing } from '@/lib/missions/chart';
import { checkNow, isFresh } from '@/lib/missions/state';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';
import { Verdict } from './verdict';

/** Choose each part of a chart and watch it being drawn. Nothing is said before all parts are checked. */
export function ChartTask({ block, draft, update }: DraftOf<WorkDraft> & { block: ChartBlock }) {
  const w = t.mission.chart;
  const { id, title, text, table, fields, made } = block;
  const picks = picksOf(draft, block);
  const now = chartNow(draft, block);
  const left = fields.filter((f) => !picks[f.id]).length;
  const checked = isFresh(draft, id, now);
  const count = fields.filter((f) => partRight(f, picks[f.id]!)).length;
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
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={table.caption}>
        <table className="numbers max-w-[46rem]">
          <caption className="mb-1 text-start font-semibold">{table.caption}</caption>
          <thead>
            <tr>
              {table.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (i ? <td key={i}>{cell}</td> : <th key={i} scope="row">{cell}</th>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="chart-desk">
        <div className="chart-preview">
          <p className="font-semibold">{w.preview}</p>
          <Picture drawn={drawing(block, picks)} made={made} />
        </div>
        <div className="grid content-start gap-4">
          {fields.map((f) => {
            const key = `${id}:${f.id}`;
            const option = f.options.find((o) => o.id === picks[f.id]);
            return (
              <div key={f.id}>
                <label htmlFor={key} className="block font-semibold">
                  {f.label}
                </label>
                <select id={key} className="field mt-1" value={option?.id ?? ''} onChange={(e) => update({ picks: { ...draft.picks, [key]: e.target.value } })}>
                  <option value="">{w.choose}</option>
                  {f.options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.text}
                    </option>
                  ))}
                </select>
                {checked && option && (
                  <p className="chart-why swap" data-right={Boolean(option.right)}>
                    <strong className="font-semibold">{option.right ? t.mission.right : t.mission.notYet}</strong> <Rich text={option.why} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {!checked && (
        <button type="button" className="btn mt-6 max-sm:w-full" aria-disabled={left > 0} aria-describedby={`${id}-left`} onClick={() => left === 0 && update(checkNow(draft, id, now))}>
          {t.mission.check}
        </button>
      )}
      <p id={`${id}-left`} className="mt-2 text-base empty:hidden">
        {!checked && left > 0 ? w.left(left) : ''}
      </p>
      <Verdict right={checked ? count === fields.length : null} words={w.score(count, fields.length)}>
        {count < fields.length && <p className="mt-2 text-base">{w.fix}</p>}
      </Verdict>
      {checked && count < fields.length && (
        <details>
          <summary className="link">{w.sample}</summary>
          <div className="chart-sample">
            <Picture drawn={drawing(block, rightPicks(block))} made={made} />
          </div>
        </details>
      )}
    </div>
  );
}

const L = 40; // room for the marks of the vertical axis
const R = 8;
const T = 46; // room for the made-up line and the highest number
const SLICES = ['var(--color-leaf)', 'var(--color-sky)', 'var(--color-yellow)', 'var(--color-coral)'];

/** A name under the axis, on two lines when one is too wide for its place. */
function lines(name: string, room: number): string[] {
  const words = name.split(' ');
  if (name.length * 8 <= room || words.length < 2) return [name];
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
}

/** The chart in plain SVG. The words that can be long are HTML around it, so that they wrap. */
function Picture({ drawn, made }: { drawn: Drawing | string | null; made: string }) {
  const w = t.mission.chart;
  const [W, setW] = useState(420); // drawn at the width it has on the page, so that the numbers keep their size
  const box = useRef<HTMLElement>(null);
  const there = typeof drawn === 'object' && drawn !== null;
  useEffect(() => {
    if (!box.current) return;
    const watch = new ResizeObserver(([entry]) => entry!.contentRect.width > 0 && setW(Math.round(entry!.contentRect.width)));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [there]);
  if (!there)
    return (
      <p className="chart-none" role="status">
        {drawn ?? w.wait}
      </p>
    );

  const { kind, labels, values, base, title, xname, yname, source } = drawn;
  const H = Math.round(Math.max(250, Math.min(340, W * 0.68)));
  const marks = ticks(base, Math.max(base + 1, ...values)); // every number may lie below a cut axis
  const low = base;
  const high = marks.at(-1)!;
  const py = (n: number) => H - 48 - ((Math.max(low, n) - low) / (high - low)) * (H - 48 - T);
  const slot = (W - L - R) / labels.length;
  const wide = Math.min(84, slot * 0.6);
  const mid = (i: number) => L + slot * (i + 0.5);
  const alt = `${w.kinds[kind]}. ${title || w.noTitle}. ${labels.map((name, i) => `${name}: ${show(values[i]!)}`).join('; ')}. ${kind === 'pie' ? '' : `${w.from(show(base))} `}${made}.`;
  const total = values.reduce((sum, n) => sum + n, 0);
  const radius = Math.min(W / 2 - 16, (H - T) / 2 - 4);
  const [cx, cy] = [W / 2, T + (H - T) / 2 - 4];
  const point = (turn: number, r: number) => `${cx + r * Math.sin(turn * 2 * Math.PI)} ${cy - r * Math.cos(turn * 2 * Math.PI)}`;
  let turned = 0;

  return (
    <figure ref={box} className="chart chart-box">
      <figcaption>
        <p className="font-semibold">{title || <span className="text-soft">{w.noTitle}</span>}</p>
        {kind !== 'pie' && <p className="text-base">{yname ? `${w.up}: ${yname}` : w.noY}</p>}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt}>
        <text x={W - R} y="16" textAnchor="end" className="strong">
          {made}
        </text>
        {kind === 'pie' ? (
          values.map((n, i) => {
            const [from, to] = [turned, (turned += n / total)];
            const [x, y] = point((from + to) / 2, radius * 0.62).split(' ');
            return (
              <g key={labels[i]}>
                <path d={`M${cx} ${cy}L${point(from, radius)}A${radius} ${radius} 0 ${to - from > 0.5 ? 1 : 0} 1 ${point(to, radius)}Z`} fill={SLICES[i % SLICES.length]} className="slice" />
                <circle cx={x} cy={y} r="13" className="badge" />
                <text x={x} y={Number(y) + 5} textAnchor="middle" className="strong">
                  {i + 1}
                </text>
              </g>
            );
          })
        ) : (
          <>
            {marks.map((n) => (
              <g key={n}>
                <path d={`M${L} ${py(n)}H${W - R}`} className={n === low ? 'axis' : 'grid'} />
                <text x={L - 8} y={py(n) + 5} textAnchor="end">
                  {show(n)}
                </text>
              </g>
            ))}
            {kind === 'line' && <path d={values.map((n, i) => `${i ? 'L' : 'M'}${mid(i)} ${py(n)}`).join('')} className="trace" />}
            {values.map((n, i) => (
              <g key={labels[i]}>
                {kind === 'bar' ? <rect x={mid(i) - wide / 2} y={py(n)} width={wide} height={py(low) - py(n)} className="bar" /> : <circle cx={mid(i)} cy={py(n)} r="6.5" className="dot" />}
                <text x={mid(i)} y={py(n) - 10} textAnchor="middle" className="strong">
                  {show(n)}
                </text>
                <text x={mid(i)} y={H - 28} textAnchor="middle">
                  {lines(labels[i]!, slot).map((line, j) => (
                    <tspan key={j} x={mid(i)} dy={j ? 18 : 0}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>
      {kind === 'pie' ? (
        <ol className="chart-key">
          {labels.map((name, i) => (
            <li key={name}>
              <span aria-hidden="true" className="chart-chip" style={{ background: SLICES[i % SLICES.length] }} />
              {i + 1}. {name}: {show(values[i]!)} ({show((values[i]! / total) * 100)}%)
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-center text-base">{xname ? `${w.across}: ${xname}` : w.noX}</p>
      )}
      <p className="mt-2 text-base">{source ? `${w.source}: ${source}` : w.noSource}</p>
    </figure>
  );
}
