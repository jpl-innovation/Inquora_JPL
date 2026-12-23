import { rubric } from '../content/source-detective/lesson.ts';
import { CRAAP, craap, question, sources } from '../content/source-detective/sources.ts';
import { t } from '../i18n/vi.ts';
import { showDate, stamp, type Row } from './profile.ts';
import type { Craap, Lang, SavedOutput, Score, Slot, SourceCriterion, SourceDraft, SourceId, SourceSheet } from './types.ts';

export const sourceCriteria = Object.keys(rubric) as SourceCriterion[];
export type SheetGap = 'picked' | 'ratings' | 'chosen' | 'why' | 'doubt' | 'tradeOff' | 'scores' | 'reflection';

/** What a sheet still needs. The standalone exercise does not ask for scores or a reflection. */
export function sheetGaps(draft: SourceDraft, madeIn: Slot): SheetGap[] {
  const gaps: SheetGap[] = [];
  if (draft.picked.length < 2) gaps.push('picked'); // the rest is not on the page until there are two sources
  else {
    if (draft.picked.some((id) => CRAAP.some((c) => !draft.ratings[id]?.[c]))) gaps.push('ratings');
    if (!draft.chosen) gaps.push('chosen');
    for (const key of ['why', 'doubt', 'tradeOff'] as const) if (!draft[key].trim()) gaps.push(key);
  }
  if (madeIn === 'lesson') {
    if (sourceCriteria.some((c) => !draft.scores[c])) gaps.push('scores');
    if (!draft.reflection.trim()) gaps.push('reflection');
  }
  return gaps;
}

/** Takes a source, or puts it back. Ratings stay, so a source taken again is as the student left it. */
export function take(draft: SourceDraft, id: SourceId): Partial<SourceDraft> {
  const picked = draft.picked.includes(id) ? draft.picked.filter((x) => x !== id) : [...draft.picked, id].slice(0, 2);
  return { picked, chosen: draft.chosen && picked.includes(draft.chosen) ? draft.chosen : null, compared: false };
}

export type Reading = { id: SourceId; criterion: Craap; yours: Score; fair: [Score, Score]; agrees: boolean };
/** The student's ratings beside the range INQUORA would accept. */
export function readings(draft: Pick<SourceDraft, 'picked' | 'ratings'>): Reading[] {
  return draft.picked.flatMap((id) =>
    CRAAP.flatMap((criterion) => {
      const yours = draft.ratings[id]?.[criterion];
      if (!yours) return [];
      const { fair } = sources[id].clues[criterion];
      return [{ id, criterion, yours, fair, agrees: yours >= fair[0] && yours <= fair[1] }];
    }),
  );
}
/** The source INQUORA would lean on for this one question. */
export const better = ([a, b]: SourceId[]): SourceId => (sources[a!].rank > sources[b!].rank ? a! : b!);

export function toSheet(draft: SourceDraft, madeIn: Slot, before: SourceSheet | null): SourceSheet {
  const { picked, chosen, ratings } = draft;
  if (picked.length !== 2 || !chosen) throw new Error('toSheet needs two sources and a choice; call sheetGaps() first');
  return {
    ...draft, ...stamp(madeIn, before), kind: 'source-sheet', exercise: 'evaluation-table', chosen, picked: [picked[0]!, picked[1]!],
    ratings: { [picked[0]!]: ratings[picked[0]!], [picked[1]!]: ratings[picked[1]!] },
  };
}
export const toSourcesAgain = ({ firstStop, picked, ratings, chosen, why, doubt, tradeOff, compared, scores, reflection, helpUsed }: SourceSheet): SourceDraft =>
  ({ firstStop, picked, ratings, chosen, why, doubt, tradeOff, compared, scores, reflection, helpUsed });

/** True when everything in the draft is already in the saved record. Opening INQUORA's reading is not a change. */
export function isSheetSaved(draft: SourceDraft, record: SourceSheet | SourceDraft): boolean {
  const pick = (x: SourceDraft | SourceSheet) =>
    JSON.stringify([
      x.firstStop, x.picked, x.picked.map((id) => CRAAP.map((c) => x.ratings[id]?.[c])), x.chosen, x.why, x.doubt, x.tradeOff,
      sourceCriteria.map((c) => x.scores[c]), x.reflection, x.helpUsed,
    ]);
  return pick(draft) === pick(record);
}

/** What to write on the label of a saved notebook. */
export const titleOf = (r: SavedOutput): { text: string; lang: Lang } =>
  r.kind === 'source-sheet' ? { text: sources[r.chosen].title, lang: 'vi' } : { text: r.question, lang: r.lang };

/** The rows of a sheet, shared by the page, the printout and the copied text. The ratings have their own table. */
export function sheetRows(s: SourceSheet): Row[] {
  const l = t.sheet;
  const scores = sourceCriteria.filter((c) => s.scores[c]).map((c) => `${rubric[c].name}: ${s.scores[c]}/4`);
  return [
    { label: l.why, text: s.why },
    { label: l.doubt, text: s.doubt },
    { label: l.tradeOff, text: s.tradeOff },
    { label: t.profile.scores, text: scores.join('\n') },
    { label: l.firstStop, text: s.firstStop },
    { label: l.reflection, text: s.reflection },
    { label: t.profile.helpUsed, text: s.helpUsed },
  ].filter((row) => row.text.trim());
}

export function sheetText(s: SourceSheet): string {
  const l = t.sheet;
  return [
    `${l.heading} (INQUORA), ${showDate(s.updatedAt)}`,
    l.madeUp,
    `${l.question}\n${question.en}`,
    ...s.picked.map((id, i) =>
      [`${l.source(i)}: ${sources[id].title} (${sources[id].kind}, ${sources[id].year})`, ...CRAAP.map((c) => `- ${craap[c].name}: ${s.ratings[id]?.[c] ?? '-'}/4`)].join('\n'),
    ),
    `${l.chosen}\n${sources[s.chosen].title}`,
    ...sheetRows(s).map((row) => `${row.label}\n${row.text}`),
  ].join('\n\n');
}
