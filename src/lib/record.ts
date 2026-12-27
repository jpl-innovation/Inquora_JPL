import { rubric as questionRubric } from '#content/question-builder/lesson';
import { rubric as sourceRubric } from '#content/source-detective/lesson';
import { CRAAP, craap, question, sources } from '#content/source-detective/sources';
import { profileRows, profileText, type Row } from './profile.ts';
import { sheetRows, sheetText } from './sheet.ts';
import type { Lang, Rubric, SavedOutput, SourceSheet } from './types.ts';
import { mainRows, rubricOf, workText, workTitle } from './worksheet.ts';
import { t } from '#words';

/** What to write on the label of a saved notebook. */
export function titleOf(r: SavedOutput): { text: string; lang: Lang } {
  if (r.kind === 'source-sheet') return { text: sources[r.chosen].title, lang: t.lang };
  return r.kind === 'inquiry-profile' ? { text: r.question, lang: r.lang } : { text: workTitle(r.kind, r), lang: t.lang };
}
export const textOf = (r: SavedOutput) => (r.kind === 'source-sheet' ? sheetText(r) : r.kind === 'inquiry-profile' ? profileText(r) : workText(r));
export const rubricFor = (kind: SavedOutput['kind']): Rubric<string> => (kind === 'inquiry-profile' ? questionRubric : kind === 'source-sheet' ? sourceRubric : rubricOf(kind));

/** What a friend gets to read: the work, without scores, reflection or who helped. */
export function shownRows(r: SavedOutput): Row[] {
  const read = (r: SourceSheet): Row[] => [
    { label: t.sheet.question, text: question.en },
    ...r.picked.map((id, i) => ({
      label: t.sheet.source(i),
      text: [`${sources[id].title} (${sources[id].kind}, ${sources[id].year})`, ...CRAAP.map((c) => `${craap[c].name} ${r.ratings[id]?.[c] ?? '-'}/4: ${sources[id].clues[c].text}`)].join('\n'),
    })),
    { label: t.sheet.chosen, text: sources[r.chosen].title },
  ];
  const rows = r.kind === 'source-sheet' ? [...read(r), ...sheetRows(r)] : r.kind === 'inquiry-profile' ? profileRows(r) : mainRows(r.kind, r);
  return rows.filter((row) => !row.own);
}
