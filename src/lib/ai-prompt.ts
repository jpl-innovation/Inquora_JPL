import { rubric, scoreNames } from '#content/question-builder/lesson';
import { rubric as sourceRubric } from '#content/source-detective/lesson';
import { CRAAP, craap, question, sources } from '#content/source-detective/sources';
import { t } from '#words';
import { showPath } from './profile.ts';
import type { InquiryProfile, QuestionDraft, Rubric, Score, SourceDraft, LessonWork, WorkDraft } from './types.ts';
import { mainRows, rubricOf } from './worksheet.ts';

const p = t.prompt;
const RULES = p.rules.join('\n');
const or = (text: string) => text.trim() || p.notWritten;
const rubricText = <C extends string>(rubric: Rubric<C>) =>
  [
    'Rubric:',
    ...(Object.keys(rubric) as C[]).map((c) =>
      [`${rubric[c].name} (${rubric[c].meaning})`, ...([1, 2, 3, 4] as Score[]).map((n) => `  ${n} ${scoreNames[n].en}: ${rubric[c].levels[n]}`)].join('\n'),
    ),
  ].join('\n');

/** The text a student copies into an AI chat of their choice. Nothing is sent from here. */
export function aiPrompt(draft: QuestionDraft): string {
  return [
    p.who(p.question),
    [
      p.mine,
      `- ${p.path}: ${draft.path.length ? showPath(draft.path as InquiryProfile['path']).join(' > ') : p.notChosen}`,
      `- Population: ${or(draft.population)}`,
      `- Context: ${or(draft.context)}`,
      `- Specific issue: ${or(draft.issue)}`,
      `- Research question: ${or(draft.question)}`,
    ].join('\n'),
    rubricText(rubric),
    RULES,
  ].join('\n\n');
}

/** The same for two sources. It gives the AI the lines the student read, so it has something to check against. */
export function aiSourcePrompt(draft: SourceDraft): string {
  const name = (id: SourceDraft['picked'][number]) => p.source('AB'[draft.picked.indexOf(id)]!);
  return [
    p.who(p.sources),
    `${p.asked}: ${question.en}`,
    p.madeUpSources,
    ...draft.picked.map((id) =>
      [
        `${name(id)}: ${sources[id].title} (${sources[id].kind}, ${sources[id].publisher}, ${sources[id].year})`,
        ...CRAAP.map((c) => `- ${craap[c].name}: ${sources[id].clues[c].text} ${p.myScore}: ${draft.ratings[id]?.[c] ?? p.notScored}/4`),
      ].join('\n'),
    ),
    [
      p.mine,
      `- ${p.chosen}: ${draft.chosen ? name(draft.chosen) : p.notChosen}`,
      `- ${p.why}: ${or(draft.why)}`,
      `- ${p.doubt}: ${or(draft.doubt)}`,
      `- ${p.tradeOff}: ${or(draft.tradeOff)}`,
    ].join('\n'),
    rubricText(sourceRubric),
    RULES,
  ].join('\n\n');
}

/** The same for lessons 3 to 5 and for a project. */
export function aiWorkPrompt(kind: LessonWork, draft: WorkDraft): string {
  return [
    p.who(p.work[kind]),
    ...(['research-project', 'citation-record'].includes(kind) ? [] : [p.madeUpWork]),
    [p.mine, ...mainRows(kind, draft).map((row) => `- ${row.label}: ${row.text}`)].join('\n'),
    rubricText(rubricOf(kind)),
    RULES,
  ].join('\n\n');
}
