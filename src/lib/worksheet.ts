import { mistakes, oldOriginal, original, samples, lesson as citation } from '#content/citation-clinic/lesson';
import { evidence, lesson as argument, reasonings, statements, trays } from '#content/evidence-challenge/lesson';
import { findings, lesson as brief, themes } from '#content/knowledge-brief/lesson';
import { sources } from '#content/source-detective/sources';
import { pathRubric } from '#content/stage-two/rubric';
import { t } from '#words';
import { inText, plain, reference, sortRefs } from './citation.ts';
import { showDate, stamp, type Row } from './profile.ts';
import { projectRows, projectTitle } from './project.ts';
import { rubric as questionRubric } from '#content/question-builder/lesson';
import { rubric as sourceRubric } from '#content/source-detective/lesson';
import { missionGaps, missionRows, missions, missionTitle } from './missions/index.ts';
import { isMission, MISSIONS } from './missions/ids.ts';
import type { LessonWork, MilestoneSlug, Rubric, Slot, SourceId, WorkDraft, WorkKind, Worksheet } from './types.ts';

type Spec = {
  rubric: Rubric<string>;
  gaps: (draft: WorkDraft) => string[];
  title: (draft: WorkDraft) => string;
  rows: (draft: WorkDraft) => Row[]; // the work itself, without what the student wrote about it
};
const blank = (text?: string) => !text?.trim();
const get = (draft: WorkDraft, key: string) => draft.texts[key]?.trim() ?? '';
const open = (draft: WorkDraft, keys: string[]) => keys.filter((key) => blank(draft.texts[key]));
const unpicked = (draft: WorkDraft, prefix: string, items: { id: string }[]) => items.some(({ id }) => !draft.picks[`${prefix}:${id}`]);

/** The sources a brief is built from, in the order of the list. */
export const briefSources = (draft: WorkDraft) => (Object.keys(findings) as SourceId[]).filter((id) => draft.picks[`on:${id}`]);
export const nameOf = (kinds: { id: string; name: string }[], id?: string) => kinds.find((kind) => kind.id === id)?.name ?? '';

const lessonSpecs: Record<LessonWork, Spec> = {
  'evidence-argument': {
    rubric: argument.rubric,
    title: (d) => get(d, 'claim'),
    gaps: (d) => [
      ...(unpicked(d, 's', statements) ? ['statements'] : []),
      ...(unpicked(d, 'e', evidence) ? ['scale'] : []),
      ...open(d, ['link']),
      ...(unpicked(d, 'v', reasonings) ? ['verdicts'] : []),
      ...open(d, ['claim', 'evidence', 'reasoning']),
    ],
    rows: (d) => [
      { label: 'Claim', text: get(d, 'claim') },
      { label: 'Evidence', text: get(d, 'evidence') },
      { label: 'Reasoning', text: get(d, 'reasoning') },
      { label: t.evidence.linkRow, text: get(d, 'link') },
      ...trays.map((tray) => ({ label: tray.id === 'off' ? tray.name : `${tray.name} ${tray.vi}`, text: evidence.filter((e) => d.picks[`e:${e.id}`] === tray.id).map((e) => e.text).join('\n') })),
    ],
  },
  // Work from before 2026-12-30 names Nguyễn & Trần, the made-up authors of the old passage.
  'citation-record': {
    rubric: citation.rubric,
    title: (d) => (d.list.length ? t.citation.recordTitle(d.list.length) : ''),
    gaps: (d) => [...(d.list.length ? [] : ['list']), ...open(d, ['paraphrase']), ...(unpicked(d, 'm', samples) ? ['mistakes'] : [])],
    rows: (d) => {
      const refs = sortRefs(d.list);
      return [
        { label: 'Reference list', text: refs.map((ref) => plain(reference(ref))).join('\n') },
        { label: 'In-text citations', text: refs.map((ref) => `${inText(ref).parenthetical}   ${inText(ref).narrative}`).join('\n') },
        { label: t.citation.originalRow, text: d.texts.paraphrase?.trim() ? (/Trần/.test(d.texts.paraphrase.normalize('NFC')) ? oldOriginal : original) : '' },
        { label: 'Paraphrasing', text: get(d, 'paraphrase') },
        { label: t.citation.mistakesRow, text: samples.filter((s) => d.picks[`m:${s.id}`] === s.answer).map((s) => `${nameOf(mistakes, s.answer)}: ${s.text}`).join('\n') },
      ];
    },
  },
  'knowledge-brief': {
    rubric: brief.rubric,
    title: (d) => get(d, 'topic'),
    gaps: (d) => {
      const on = briefSources(d);
      if (on.length < 3) return ['sources']; // the rest is not on the page until there are three
      return [
        ...(on.some((id) => blank(d.texts[`point:${id}`])) ? ['points'] : []),
        ...(on.some((id) => !d.picks[`theme:${id}`]) ? ['themes'] : []),
        ...open(d, ['same', 'differ', 'topic', 'findings', 'support', 'takeaways']),
      ];
    },
    rows: (d) => {
      const on = briefSources(d);
      return [
        { label: 'Topic & Background', text: get(d, 'topic') },
        { label: 'Key Findings', text: get(d, 'findings') },
        { label: 'Supporting Evidence', text: get(d, 'support') },
        { label: 'Key Takeaways', text: get(d, 'takeaways') },
        { label: 'References', text: sortRefs(on.map((id) => findings[id].ref)).map((ref) => plain(reference(ref))).join('\n') },
        { label: t.brief.same.label, text: get(d, 'same') },
        { label: t.brief.differ.label, text: get(d, 'differ') },
        ...on.map((id) => ({
          label: t.brief.fromSource(sources[id].title),
          text: [get(d, `point:${id}`), get(d, `data:${id}`), nameOf(themes, d.picks[`theme:${id}`])].filter(Boolean).join('\n'),
        })),
      ];
    },
  },
  'research-project': {
    rubric: pathRubric,
    title: projectTitle,
    gaps: (d) => open(d, ['question']),
    rows: projectRows,
  },
};

// A friend who reads a mission uses the rubric of its lesson. The student is not asked to score it.
const rubrics: Record<MilestoneSlug, Rubric<string>> = {
  'question-builder': questionRubric, 'source-detective': sourceRubric, 'evidence-challenge': argument.rubric, 'citation-clinic': citation.rubric, 'knowledge-brief': brief.rubric, 'research-report': pathRubric, 'research-poster': pathRubric,
};
const specs = {
  ...lessonSpecs,
  ...Object.fromEntries(MISSIONS.map((id) => [id, { rubric: rubrics[missions[id].lesson], gaps: missionGaps(id), title: (d: WorkDraft) => missionTitle(id, d), rows: (d: WorkDraft) => missionRows(id, d) }])),
} as Record<WorkKind, Spec>;
/** What is made up in a piece of work, or where it comes from. */
export const madeUpIn = (kind: WorkKind) => (isMission(kind) ? missions[kind].note : t.workView.madeUp[kind]);

export const rubricOf = (kind: WorkKind) => specs[kind].rubric;
export const workTitle = (kind: WorkKind, draft: WorkDraft) => specs[kind].title(draft);
export const mainRows = (kind: WorkKind, draft: WorkDraft): Row[] => specs[kind].rows(draft).filter((row) => row.text.trim());

/** What a worksheet still needs. The standalone exercise and a project do not have to be scored. */
export const workGaps = (kind: WorkKind) => (draft: WorkDraft, madeIn: Slot): string[] => [
  ...specs[kind].gaps(draft),
  ...(madeIn === 'lesson'
    ? [...(Object.keys(specs[kind].rubric).some((c) => !draft.scores[c]) ? ['scores'] : []), ...(blank(draft.reflection) ? ['reflection'] : [])]
    : []),
];

export const toWorksheet = (kind: WorkKind) => (draft: WorkDraft, madeIn: Slot, before: Worksheet | null): Worksheet => ({ ...toWorkAgain(draft), ...stamp(madeIn, before), kind });
export const toWorkAgain = ({ texts, picks, list, scores, reflection, helpUsed }: WorkDraft): WorkDraft => ({ texts, picks, list, scores, reflection, helpUsed });

/** True when everything in the draft is already in the saved record. A reference that is still being typed is not work yet, and neither is
    the stage of a mission that is open. */
export function isWorkSaved(draft: WorkDraft, record: WorkDraft): boolean {
  const flat = (fields: Record<string, unknown>) => Object.entries(fields).filter(([key, value]) => value !== '' && !key.startsWith('ref:') && !key.startsWith('@')).sort(([a], [b]) => (a < b ? -1 : 1));
  const pick = (x: WorkDraft) => JSON.stringify([flat(x.texts), flat(x.picks), x.list.map(flat), flat(x.scores), x.reflection, x.helpUsed]);
  return pick(draft) === pick(record);
}

/** Everything in a worksheet, shared by the page, the printout and the copied text. */
export function workRows(kind: WorkKind, draft: WorkDraft): Row[] {
  const { rubric } = specs[kind];
  return [
    ...mainRows(kind, draft),
    { label: t.profile.scores, text: Object.keys(rubric).filter((c) => draft.scores[c]).map((c) => `${rubric[c]!.name}: ${draft.scores[c]}/4`).join('\n') },
    { label: t.workView.first, text: get(draft, 'first') },
    { label: t.workView.reflection, text: draft.reflection },
    { label: t.profile.helpUsed, text: draft.helpUsed },
  ].filter((row) => row.text.trim());
}
export const workText = (w: Worksheet) =>
  [`${t.works[w.kind].name} (INQUORA), ${showDate(w.updatedAt)}`, madeUpIn(w.kind), ...workRows(w.kind, w).map((row) => `${row.label}\n${row.text}`)].filter(Boolean).join('\n\n');
