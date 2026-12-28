/* A small spreadsheet: a fixed table of practice data and cells that take a formula. The formulas are read by hand, never run as code. */
import { median, mean, show, toNumber } from '../data.ts';
import type { WorkDraft } from '../types.ts';
import { firstChecked, lastChecked, wasChecked } from './state.ts';
import type { Logic } from './type.ts';

export type SheetCell = {
  id: string;
  label: string;
  answer: number;
  percent?: boolean;
  how: string; // said when it is wrong and no known slip fits
  why: string;
  slips?: [value: number, say: string][];
};
export type SheetBlock = {
  type: 'sheet';
  id: string;
  title: string;
  if?: { of: string; is: string[] };
  text?: string;
  note: string; // that the data are made up, shown beside the table
  head: string[]; // row 1; the data start in row 2, the first column is A
  rows: (string | number)[][];
  cells: SheetCell[];
};

export type FormulaError = 'long' | 'syntax' | 'name' | 'outside' | 'text' | 'div0';
export type Result = { value: number; refs: boolean } | { error: FormulaError };

const MAX = 100; // letters; also bounds how deep the reader can go
const FUNCTIONS: Record<string, (n: number[]) => number> = {
  SUM: (n) => n.reduce((a, b) => a + b, 0),
  AVERAGE: (n) => mean(n),
  MEDIAN: (n) => median(n),
  MIN: (n) => Math.min(...n),
  MAX: (n) => Math.max(...n),
  COUNT: (n) => n.length,
};
const TESTS: Record<string, (a: number, b: number) => boolean> = {
  '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b, '=': (a, b) => a === b, '<>': (a, b) => a !== b,
};
class Stop extends Error {
  code: FormulaError;
  constructor(code: FormulaError) {
    super(code);
    this.code = code;
  }
}

/** What a formula gives on these rows. Ranges, + - * /, brackets, SUM AVERAGE MEDIAN MIN MAX COUNT COUNTIF. Both , and ; separate. */
export function calculate(input: string, rows: (string | number)[][]): Result {
  if (input.length > MAX) return { error: 'long' };
  const source = input.trim().replace(/[“”]/g, '"').replace(/^=/, '').toUpperCase();
  // Leftovers that are no token become a token of their own, so that they are refused.
  const tokens = source.match(/"[^"]*"|[A-Z]+\d*|\d+(\.\d+)?|<=|>=|<>|[^\s]/g) ?? [];
  let at = 0;
  let refs = false;
  const peek = () => tokens[at] ?? '';
  const take = (want?: string) => {
    const got = tokens[at++];
    if (got === undefined || (want !== undefined && got !== want)) throw new Stop('syntax');
    return got;
  };
  const ref = (token: string): [col: number, row: number] => {
    const m = /^([A-Z]+)(\d+)$/.exec(token);
    if (!m) throw new Stop('syntax');
    const col = m[1]!.length === 1 ? m[1]!.charCodeAt(0) - 65 : -1;
    const row = Number(m[2]) - 2;
    if (col < 0 || row < 0 || row >= rows.length || col >= rows[0]!.length) throw new Stop('outside');
    refs = true;
    return [col, row];
  };
  /** A range or one cell, as the numbers in it. Words are passed over, as in a spreadsheet. */
  const range = (): number[] => {
    const a = ref(take());
    const b = peek() === ':' ? (take(), ref(take())) : a;
    const out: number[] = [];
    for (let row = Math.min(a[1], b[1]); row <= Math.max(a[1], b[1]); row++)
      for (let col = Math.min(a[0], b[0]); col <= Math.max(a[0], b[0]); col++) {
        const v = rows[row]![col];
        if (typeof v === 'number') out.push(v);
      }
    return out;
  };
  const isRange = () => /^[A-Z]+\d+$/.test(peek()) && (tokens[at + 1] === ':' || [',', ';', ')'].includes(tokens[at + 1] ?? ''));
  const call = (name: string): number => {
    if (name !== 'COUNTIF' && !Object.hasOwn(FUNCTIONS, name)) throw new Stop('name');
    take('(');
    if (name === 'COUNTIF') {
      const values = range();
      if (![',', ';'].includes(take())) throw new Stop('syntax');
      let test = take();
      if (test.startsWith('"')) test = test.slice(1, -1);
      else while (peek() !== ')' && peek() !== '') test += take();
      const m = /^\s*(<=|>=|<>|<|>|=)?\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(test);
      if (!m) throw new Stop('syntax');
      take(')');
      return values.filter((v) => TESTS[m[1] ?? '=']!(v, Number(m[2]!.replace(',', '.')))).length;
    }
    const values: number[] = [];
    for (;;) {
      values.push(...(isRange() ? range() : [sum()]));
      const next = take();
      if (next === ')') break;
      if (next !== ',' && next !== ';') throw new Stop('syntax');
    }
    if (!values.length && name !== 'SUM' && name !== 'COUNT') throw new Stop('div0');
    return FUNCTIONS[name]!(values);
  };
  const atom = (): number => {
    const token = take();
    if (token === '-') return -atom();
    if (token === '+') return atom();
    if (token === '(') {
      const v = sum();
      take(')');
      return v;
    }
    if (/^\d/.test(token)) return Number(token);
    if (/^[A-Z]+$/.test(token)) return call(token);
    const [col, row] = ref(token);
    const v = rows[row]![col];
    if (typeof v !== 'number') throw new Stop('text');
    return v;
  };
  const product = (): number => {
    let v = atom();
    while (peek() === '*' || peek() === '/') {
      const by = take();
      const n = atom();
      if (by === '/' && n === 0) throw new Stop('div0');
      v = by === '*' ? v * n : v / n;
    }
    return v;
  };
  function sum(): number {
    let v = product();
    while (peek() === '+' || peek() === '-') v = take() === '+' ? v + product() : v - product();
    return v;
  }
  try {
    const value = sum();
    if (at < tokens.length) return { error: 'syntax' };
    return Number.isFinite(value) ? { value, refs } : { error: 'div0' };
  } catch (e) {
    if (e instanceof Stop) return { error: e.code };
    throw e;
  }
}

/** What one cell holds: a plain number (6,5 or 6.5) or a formula. */
export function read(input: string, rows: (string | number)[][]): Result {
  const plain = toNumber(input);
  return plain === null ? calculate(input, rows) : { value: plain, refs: false };
}
/** Right within a rounding to one decimal, as 33,3 for 33.33. */
export const near = (a: number, b: number) => Math.abs(a - b) < 0.0501;
export const cellRight = (cell: SheetCell, input: string, rows: (string | number)[][]) => {
  const got = read(input, rows);
  return 'value' in got && near(got.value, cell.answer);
};

export const cellKey = (block: SheetBlock, cell: SheetCell) => `${block.id}:${cell.id}`;
const typed = (d: WorkDraft, key: string) => d.texts[key]?.trim() ?? '';
export const sheetLogic: Logic<SheetBlock> = {
  done: (d, b) => b.cells.every((c) => wasChecked(d, cellKey(b, c))),
  text: (d, b) =>
    b.cells
      .flatMap((c) => {
        const input = typed(d, cellKey(b, c));
        const got = read(input, b.rows);
        if (!input || !('value' in got)) return [];
        return [`${c.label}: ${got.refs ? `${input} (${show(got.value, 2)})` : input}`];
      })
      .join('\n'),
  units: (d, b) =>
    b.cells.flatMap((c) => {
      const key = cellKey(b, c);
      return wasChecked(d, key) ? [{ name: c.label, first: cellRight(c, firstChecked(d, key), b.rows), now: cellRight(c, lastChecked(d, key), b.rows) }] : [];
    }),
};
