import { rubric as questionRubric } from '../content/question-builder/lesson.ts';
import { rubric as sourceRubric } from '../content/source-detective/lesson.ts';
import { CRAAP, craap, question, sources } from '../content/source-detective/sources.ts';
import { profileRows, profileText, type Row } from './profile.ts';
import { sheetRows, sheetText } from './sheet.ts';
import type { Lang, Rubric, SavedOutput, SourceSheet } from './types.ts';
import { mainRows, rubricOf, workText, workTitle } from './worksheet.ts';
import { t } from '../i18n/vi.ts';

/** What to write on the label of a saved notebook. */
export function titleOf(r: SavedOutput): { text: string; lang: Lang } {
  if (r.kind === 'source-sheet') return { text: sources[r.chosen].title, lang: 'vi' };
  return r.kind === 'inquiry-profile' ? { text: r.question, lang: r.lang } : { text: workTitle(r.kind, r), lang: 'vi' };
}
export const textOf = (r: SavedOutput) => (r.kind === 'source-sheet' ? sheetText(r) : r.kind === 'inquiry-profile' ? profileText(r) : workText(r));
export const rubricFor = (kind: SavedOutput['kind']): Rubric<string> => (kind === 'inquiry-profile' ? questionRubric : kind === 'source-sheet' ? sourceRubric : rubricOf(kind));

/** What a friend gets to read: the work, without scores, reflection or who helped. */
export function shownRows(r: SavedOutput): Row[] {
  const own = new Set<string>([t.profile.scores, t.profile.reflection, t.profile.helpUsed, t.sheet.reflection, t.sheet.firstStop]);
  const read = (r: SourceSheet) => [
    { label: t.sheet.question, text: question.en },
    ...r.picked.map((id, i) => ({
      label: t.sheet.source(i),
      text: [`${sources[id].title} (${sources[id].kind}, ${sources[id].year})`, ...CRAAP.map((c) => `${craap[c].name} ${r.ratings[id]?.[c] ?? '-'}/4: ${sources[id].clues[c].text}`)].join('\n'),
    })),
    { label: t.sheet.chosen, text: sources[r.chosen].title },
  ];
  const rows = r.kind === 'source-sheet' ? [...read(r), ...sheetRows(r)] : r.kind === 'inquiry-profile' ? profileRows(r) : mainRows(r.kind, r);
  return rows.filter((row) => !own.has(row.label));
}
