/* A chart the student builds by choosing each part of it. The picture follows every choice, good or bad. */
import type { WorkDraft } from '../types.ts';
import { firstChecked, lastChecked, valueOf, wasChecked } from './state.ts';
import type { Logic } from './type.ts';

export type ChartRole = 'type' | 'x' | 'y' | 'base' | 'title' | 'xname' | 'yname' | 'source';
export type ChartKind = 'bar' | 'line' | 'pie' | 'scatter';
export type ChartOption = {
  id: string; // for `type` a ChartKind, for `base` the number the axis starts at
  text: string;
  right?: boolean;
  why: string;
  blank?: boolean; // nothing is written on the picture
  labels?: string[]; // x: the names along the axis
  values?: number[]; // y: one number for each of them
  none?: string; // x or y: why the table gives nothing to draw with this
};
export type ChartBlock = {
  type: 'chart';
  id: string;
  title: string;
  if?: { of: string; is: string[] };
  text?: string;
  made: string; // written inside the picture: the data are made up
  table: { caption: string; head: string[]; rows: string[][] };
  noScatter: string; // why a scatter plot cannot be drawn from group numbers
  fields: { id: ChartRole; label: string; options: ChartOption[] }[];
};

export type Drawing = {
  kind: Exclude<ChartKind, 'scatter'>;
  labels: string[];
  values: number[];
  base: number;
  title: string;
  xname: string;
  yname: string;
  source: string;
};

/** The option picked in each part, or nothing. */
export const picked = (block: ChartBlock, picks: Record<string, string>) =>
  Object.fromEntries(block.fields.map((f) => [f.id, f.options.find((o) => o.id === picks[f.id])])) as Partial<Record<ChartRole, ChartOption>>;
export const picksOf = (draft: WorkDraft, block: ChartBlock) => Object.fromEntries(block.fields.map((f) => [f.id, valueOf(draft, `${block.id}:${f.id}`)]));
export const rightPicks = (block: ChartBlock) => Object.fromEntries(block.fields.map((f) => [f.id, f.options.find((o) => o.right)!.id]));

/** What can be drawn: nothing yet (null), a reason why not (a string), or the chart. */
export function drawing(block: ChartBlock, picks: Record<string, string>): Drawing | string | null {
  const { type, x, y, base, title, xname, yname, source } = picked(block, picks);
  if (!type || !x || !y) return null;
  const none = x.none ?? y.none ?? (type.id === 'scatter' ? block.noScatter : undefined);
  if (none) return none;
  const words = (o?: ChartOption) => (o && !o.blank ? o.text : '');
  return {
    kind: type.id as Drawing['kind'],
    labels: x.labels!,
    values: y.values!,
    base: type.id === 'pie' ? 0 : Number(base?.id ?? 0),
    title: words(title),
    xname: words(xname),
    yname: words(yname),
    source: words(source),
  };
}

/** Every part, as one value, so that the chart can be checked in one go. */
export const chartNow = (draft: WorkDraft, block: ChartBlock) => block.fields.map((f) => valueOf(draft, `${block.id}:${f.id}`)).join(',');
export const partRight = (field: ChartBlock['fields'][number], id: string) => Boolean(field.options.find((o) => o.id === id)?.right);

export const chartLogic: Logic<ChartBlock> = {
  done: (d, b) => wasChecked(d, b.id),
  text: (d, b) =>
    b.fields
      .flatMap((f) => {
        const o = f.options.find((x) => x.id === valueOf(d, `${b.id}:${f.id}`));
        return o ? [`${f.label}: ${o.text}`] : [];
      })
      .join('\n'),
  units: (d, b) => {
    if (!wasChecked(d, b.id)) return [];
    const [first, now] = [firstChecked(d, b.id).split(','), lastChecked(d, b.id).split(',')];
    return b.fields.map((f, i) => ({ name: f.label, first: partRight(f, first[i] ?? ''), now: partRight(f, now[i] ?? '') }));
  },
};
