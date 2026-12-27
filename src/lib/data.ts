import { t } from '#words';
import type { Fields } from './types.ts';

/** Reads a number the way Vietnamese and English students write it: 6,5 or 6.5. Anything else is not a number. */
export function toNumber(text = ''): number | null {
  const clean = text.trim().replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(clean) ? Number(clean) : null;
}
export const show = (n: number, digits = 1) => n.toLocaleString(t.locale, { maximumFractionDigits: digits });

/** Pasted cells, from a spreadsheet or typed: two columns split by a tab, a semicolon or two spaces. */
export function toRows(pasted: string): { x: string; y: string }[] {
  return pasted.split(/\r?\n/).flatMap((line) => {
    const [x = '', y = ''] = line.split(/\t|;| {2,}/).map((cell) => cell.trim());
    return x || y ? [{ x, y }] : [];
  });
}

export type Point = [x: number, y: number];
/** Only rows where both cells are numbers can be placed on a scatter plot. */
export const toPoints = (rows: Fields[]): Point[] =>
  rows.flatMap((row) => {
    const [x, y] = [toNumber(row.x), toNumber(row.y)];
    return x === null || y === null ? [] : [[x, y]];
  });

export const mean = (values: number[]) => values.reduce((sum, n) => sum + n, 0) / values.length;
export function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle]! : (sorted[middle - 1]! + sorted[middle]!) / 2;
}
export type Summary = { n: number; mean: number; median: number; min: number; max: number };
export const summary = (values: number[]): Summary | null =>
  values.length ? { n: values.length, mean: mean(values), median: median(values), min: Math.min(...values), max: Math.max(...values) } : null;

/** Pearson's r, or null when one side never changes. */
export function correlation(points: Point[]): number | null {
  if (points.length < 3) return null;
  const [mx, my] = [mean(points.map((p) => p[0])), mean(points.map((p) => p[1]))];
  let [xy, xx, yy] = [0, 0, 0];
  for (const [x, y] of points) {
    xy += (x - mx) * (y - my);
    xx += (x - mx) ** 2;
    yy += (y - my) ** 2;
  }
  return xx && yy ? xy / Math.sqrt(xx * yy) : null;
}
/** How a scatter plot reads in words. The cuts at 0.3 and 0.6 are a common classroom rule, not a law. */
export const pattern = (r: number): 'none' | 'up' | 'down' | 'strong-up' | 'strong-down' =>
  Math.abs(r) < 0.3 ? 'none' : `${Math.abs(r) >= 0.6 ? 'strong-' : ''}${r > 0 ? 'up' : 'down'}`;

export type Bar = { name: string; value: number; n: number };
/** The average of the second column for each group in the first. Numbers are cut into three equal ranges, names stay as they are. */
export function groups(rows: Fields[]): Bar[] {
  const full = rows.flatMap((row) => (toNumber(row.y) === null || !row.x?.trim() ? [] : [{ x: row.x.trim(), y: toNumber(row.y)! }]));
  const xs = full.map((row) => toNumber(row.x));
  const by = new Map<string, number[]>();
  if (full.length && xs.every((x) => x !== null) && new Set(xs).size > 5) {
    const low = Math.min(...(xs as number[]));
    const step = (Math.max(...(xs as number[])) - low) / 3;
    const names = [0, 1, 2].map((i) => `${show(low + i * step)}–${show(low + (i + 1) * step)}`);
    for (const name of names) by.set(name, []);
    full.forEach((row, i) => by.get(names[Math.min(2, Math.floor((xs[i]! - low) / step))]!)!.push(row.y));
  } else for (const { x, y } of full) by.set(x, [...(by.get(x) ?? []), y]);
  return [...by].filter(([, ys]) => ys.length).map(([name, ys]) => ({ name, value: mean(ys), n: ys.length }));
}

/** Round marks for an axis that covers these values, four to seven of them. */
export function ticks(low: number, high: number): number[] {
  if (low === high) [low, high] = [low - 1, high + 1];
  const raw = (high - low) / 5;
  const size = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].find((m) => m * size >= raw)! * size;
  const first = Math.floor(low / step + 1e-9);
  const last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}
