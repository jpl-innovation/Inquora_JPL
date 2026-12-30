'use client';

import { useEffect, useRef, useState } from 'react';
import { t } from '#words';
import { show, ticks, type Bar, type Point } from '@/lib/data';

type Common = { x: string; y: string; plain?: boolean };
type Props = Common & ({ points: Point[]; bars?: never } | { bars: Bar[]; points?: never });

const L = 48; // room for the marks of the vertical axis
const R = 8;
const T = 22;
const B = 34;

/** A scatter plot, or one bar for each group. Pointing at a mark says its value; the table has every value. `plain` is for print. */
export function Chart({ x, y, points, bars, plain }: Props) {
  const c = t.chart;
  const [tip, setTip] = useState('');
  const [W, setW] = useState(520); // drawn at the width it has on the page, so that the numbers keep their size
  const box = useRef<HTMLElement>(null);
  const H = Math.round(Math.max(210, Math.min(400, W * 0.62)));
  const empty = (points ?? bars).length === 0;
  useEffect(() => {
    if (!box.current) return;
    const watch = new ResizeObserver(([entry]) => entry!.contentRect.width > 0 && setW(Math.round(entry!.contentRect.width)));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [empty]);
  if (empty) return <p className="py-6">{c.empty}</p>;

  const ys = points ? points.map((p) => p[1]) : bars.map((bar) => bar.value);
  const yMarks = ticks(points ? Math.min(...ys) : Math.min(0, ...ys), Math.max(0.0001, ...ys) * (bars ? 1.06 : 1)); // bars always stand on zero, with room above for their number
  const xMarks = points ? ticks(Math.min(...points.map((p) => p[0])), Math.max(...points.map((p) => p[0]))) : [];
  const scale = (marks: number[], from: number, to: number) => (n: number) => from + ((n - marks[0]!) / (marks.at(-1)! - marks[0]!)) * (to - from);
  const py = scale(yMarks, H - B, T);
  const px = scale(xMarks, L + 12, W - R - 12);
  const slot = bars ? (W - L - R) / bars.length : 0;
  const wide = Math.min(96, slot * 0.62);

  return (
    <figure ref={box} className="chart">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="font-semibold">{y}</span>
        {!plain && (
          <span aria-hidden="true" className="min-h-[1.6em] text-base">
            {tip}
          </span>
        )}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={points ? c.scatterLabel(points.length, x, y) : c.barLabel(bars.length, x, y)} onPointerLeave={() => setTip('')}>
        {yMarks.map((n) => (
          <g key={n}>
            <path d={`M${L} ${py(n)}H${W - R}`} className={n === (points ? yMarks[0] : 0) ? 'axis' : 'grid'} />
            <text x={L - 10} y={py(n) + 5} textAnchor="end">
              {show(n, 2)}
            </text>
          </g>
        ))}
        {xMarks.map((n) => (
          <text key={n} x={px(n)} y={H - B + 24} textAnchor="middle">
            {show(n, 2)}
          </text>
        ))}
        {points?.map(([a, b], i) => (
          <g key={i} className="mark-hit" onPointerEnter={() => setTip(`${show(a, 2)} ${t.and} ${show(b, 2)}`)}>
            <circle cx={px(a)} cy={py(b)} r="14" fill="transparent" />
            <circle cx={px(a)} cy={py(b)} r="6.5" className="dot" />
          </g>
        ))}
        {bars?.map((bar, i) => {
          const left = L + slot * i + (slot - wide) / 2;
          const top = Math.min(py(bar.value), py(0));
          const tall = Math.abs(py(bar.value) - py(0));
          const round = Math.min(5, tall);
          return (
            <g key={bar.name} className="mark-hit" onPointerEnter={() => setTip(`${bar.name}: ${show(bar.value, 2)}${bar.n > 1 ? ` (${c.points(bar.n)})` : ''}`)}>
              <rect x={L + slot * i} y={T} width={slot} height={H - B - T} fill="transparent" />
              <path d={bar.value >= 0 ? `M${left} ${top + tall}v${-(tall - round)}q0 ${-round} ${round} ${-round}h${wide - 2 * round}q${round} 0 ${round} ${round}v${tall - round}z` : `M${left} ${top}h${wide}v${tall}h${-wide}z`} className="bar" />
              {bars.length <= 8 && (
                <text x={left + wide / 2} y={bar.value >= 0 ? top - 7 : top + tall + 18} textAnchor="middle" className="strong">
                  {show(bar.value)}
                </text>
              )}
              {bars.length <= 8 && (
                <text x={left + wide / 2} y={H - B + 24} textAnchor="middle">
                  {bar.name.length * 8 > slot ? `${bar.name.slice(0, Math.max(1, Math.floor(slot / 8) - 1))}…` : bar.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p className="text-center text-base">{x}</p>
      {!plain && (
        <details className="no-print">
          <summary className="link">{c.table}</summary>
          <div className="max-h-72 overflow-auto" tabIndex={0} role="region" aria-label={`${c.table}: ${y}`}>
            <table className="numbers">
              <thead>
                <tr>
                  <th scope="col">{x}</th>
                  <th scope="col">{bars?.some((bar) => bar.n > 1) ? `${y}, ${c.average}` : y}</th>
                </tr>
              </thead>
              <tbody>
                {points?.map(([a, b], i) => (
                  <tr key={i}>
                    <td>{show(a, 2)}</td>
                    <td>{show(b, 2)}</td>
                  </tr>
                ))}
                {bars?.map((bar) => (
                  <tr key={bar.name}>
                    <th scope="row">{bar.name}</th>
                    <td>{show(bar.value, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </figure>
  );
}
