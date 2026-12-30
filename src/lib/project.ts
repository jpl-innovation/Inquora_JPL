import { sampleNames, poster, report } from '#content/stage-two/sample';
import { judgeQuestions, methods } from '#content/stage-two/guide';
import { t } from '#words';
import { groups, show, summary, toNumber } from './data.ts';
import type { Row } from './profile.ts';
import type { Fields, LessonProgress, PathSlug, StepId, WorkDraft } from './types.ts';

// One project is one worksheet. Its rows (studies, data, findings) share `list`, told apart by `row`.
export type RowKind = 'study' | 'data' | 'finding';
export const rowsOf = (draft: WorkDraft, kind: RowKind): Fields[] => draft.list.filter((row) => row.row === kind);
export const setRows = (draft: WorkDraft, kind: RowKind, rows: Fields[]): Pick<WorkDraft, 'list'> =>
  ({ list: [...draft.list.filter((row) => row.row !== kind), ...rows.map((row) => ({ ...row, row: kind }))] });

const get = (draft: WorkDraft, key: string) => draft.texts[key]?.trim() ?? '';
const filled = (rows: Fields[], ...keys: string[]) => rows.filter((row) => keys.every((key) => row[key]?.trim()));

export const studyFields = ['source', 'aim', 'method', 'result', 'limit', 'link'] as const;
export const sections = ['title', 'abstract', 'introduction', 'literature', 'objectives', 'methodology', 'results', 'discussion', 'limitations', 'conclusion', 'references'] as const;
export type Section = (typeof sections)[number];
/** What a report cannot do without. The other three came later, so a report finished before them stays finished. */
const REQUIRED: Section[] = ['title', 'introduction', 'literature', 'methodology', 'results', 'discussion', 'conclusion', 'references'];

export const projectTitle = (draft: WorkDraft) => get(draft, 'question');
/** The names of the example only belong to the example's numbers. */
export function columnNames(draft: WorkDraft) {
  const none = draft.picks.sample ? sampleNames : t.project.unnamed;
  return { x: get(draft, 'xName') || none.x, y: get(draft, 'yName') || none.y };
}
/** A name inside a sentence. One that is all capitals, such as GPA, stays as it is. */
const inside = (name: string) => (/^\p{Lu}{2}/u.test(name) ? name : name.charAt(0).toLocaleLowerCase('vi') + name.slice(1));

const paragraphs = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');
const sentence = (text: string) => (/[.!?…]$/.test(text) ? text : `${text}.`);
const say = (label: string, text: string) => (text ? `${label}: ${sentence(text)}` : '');

/** A way to collect data, in the language of the page. */
export const methodName = ({ name, vi }: { name: string; vi: string }) => (t.lang === 'vi' ? vi.charAt(0).toUpperCase() + vi.slice(1) : name);

/** A first version of a report section, put together from the earlier steps. Empty where there is nothing to bring over. */
export function firstVersion(draft: WorkDraft, section: Section): string {
  const p = t.project;
  if (section === 'introduction') return paragraphs(get(draft, 'problem') && sentence(get(draft, 'problem')), get(draft, 'question') && p.compose.asks(get(draft, 'question')), get(draft, 'worth') && sentence(get(draft, 'worth')));
  if (section === 'abstract')
    return [get(draft, 'problem'), get(draft, 'question') && p.compose.asks(get(draft, 'question')), get(draft, 'who') && `${p.who.label}: ${get(draft, 'who')}`, get(draft, 'reading'), get(draft, 'r:conclusion')].filter(Boolean).map(sentence).join(' ');
  if (section === 'objectives') return get(draft, 'question') && `${p.rq}: ${get(draft, 'question')}`;
  if (section === 'literature')
    return paragraphs(
      filled(rowsOf(draft, 'study'), 'source', 'result').map((s) => `${s.source!.trim()}: ${sentence(s.result!.trim())}`).join(' '),
      say(p.same.label, get(draft, 'same')), say(p.differ.label, get(draft, 'differ')), say(p.gap.label, get(draft, 'gap')),
    );
  if (section === 'methodology') {
    const method = methods.find((m) => m.id === draft.picks.method);
    return paragraphs(method && `${p.method.label}: ${methodName(method)}.`, say(p.who.label, get(draft, 'who')), say(p.measure.label, get(draft, 'measure')), say(p.tool.label, get(draft, 'tool')), say(p.stepsField.label, get(draft, 'steps')), say(p.plan.label, get(draft, 'plan')), say(p.ethics.label, get(draft, 'ethics')));
  }
  if (section === 'results') {
    const names = columnNames(draft);
    const bars = groups(rowsOf(draft, 'data'));
    return paragraphs(bars.length > 1 && `${names.y}, ${p.compose.average} ${inside(names.x)}: ${bars.map((bar) => `${bar.name}: ${show(bar.value)}`).join('; ')}.`, get(draft, 'reading') && sentence(get(draft, 'reading')), get(draft, 'mainResults'));
  }
  if (section === 'limitations') return get(draft, 'dataLimits');
  if (section === 'references') return filled(rowsOf(draft, 'study'), 'source').map((s) => s.source!.trim()).join('\n');
  return '';
}

/** Sentences of the report a student may want on the poster. */
export const candidates = (draft: WorkDraft): string[] => [
  ...new Set(['r:results', 'r:discussion', 'r:conclusion', 'reading'].flatMap((key) => get(draft, key).split(/(?<=[.!?…])\s+|\n+/)).map((x) => x.trim()).filter((x) => x.length > 15)),
];

export const blocks = ['question', 'method', 'chart', 'findings', 'conclusion', 'references'] as const;
export type Block = (typeof blocks)[number];
const START = 'question,method|chart,findings|conclusion,references';
/** Where each block of the poster stands, as columns. Kept as text; anything missing or unknown is put right. */
export function layoutOf(draft: WorkDraft): Block[][] {
  const count = draft.picks.columns === '2' ? 2 : 3;
  const seen = new Set<string>();
  const columns = (draft.picks.layout || START).split('|').map((column) =>
    column.split(',').filter((id): id is Block => blocks.includes(id as Block) && !seen.has(id) && Boolean(seen.add(id))));
  while (columns.length < count) columns.push([]);
  const kept = columns.slice(0, count);
  kept[count - 1]!.push(...columns.slice(count).flat(), ...blocks.filter((id) => !seen.has(id)));
  return kept;
}
/** Moves a block to a place in a column. `at` counts the blocks that stay. */
export function move(layout: Block[][], block: Block, column: number, at: number): string {
  const rest = layout.map((blocks) => blocks.filter((id) => id !== block));
  rest[Math.max(0, Math.min(rest.length - 1, column))]!.splice(Math.max(0, at), 0, block);
  return rest.map((blocks) => blocks.join(',')).join('|');
}

/** What stands in a block of the poster: the student's short version, or a start taken from the report. */
export function posterText(draft: WorkDraft, part: 'title' | 'method' | 'conclusion' | 'references'): string {
  const own = get(draft, `p:${part}`);
  if (own) return own;
  if (part === 'title') return get(draft, 'r:title') || get(draft, 'question');
  const method = methods.find((m) => m.id === draft.picks.method);
  if (part === 'method') return [method ? methodName(method) : '', get(draft, 'who'), get(draft, 'tool')].filter(Boolean).join('\n');
  if (part === 'conclusion') return [get(draft, 'message'), get(draft, 'r:conclusion')].filter(Boolean).join('\n');
  return (get(draft, 'r:references') || firstVersion(draft, 'references')).split('\n').slice(0, 3).join('\n');
}
export const hasPoster = (draft: WorkDraft) => Boolean(filled(rowsOf(draft, 'finding'), 'text').length || get(draft, 'p:title') || get(draft, 'chart:title'));
export const hasReport = (draft: WorkDraft) => sections.some((id) => get(draft, `r:${id}`));

const answered = (draft: WorkDraft) => judgeQuestions.filter(({ id }) => get(draft, `say:${id}`));
const allSeen = (draft: WorkDraft, prefix: string, parts: { id: string }[]) => parts.every(({ id }) => draft.picks[`${prefix}:${id}`]);

/** The steps of a pathway that hold finished work. */
export function donePath(slug: PathSlug, progress: LessonProgress, draft: WorkDraft, saved: boolean): StepId[] {
  const has = (...keys: string[]) => keys.every((key) => get(draft, key));
  const done: Partial<Record<StepId, boolean>> =
    slug === 'research-report'
      ? {
          'read-report': allSeen(draft, 'seen', report.parts),
          ask: has('question'),
          literature: filled(rowsOf(draft, 'study'), 'source', 'result').length >= 2 && has('gap'),
          method: Boolean(draft.picks.method) && has('who', 'tool', 'steps'),
          data: rowsOf(draft, 'data').filter((row) => toNumber(row.y) !== null).length >= 5 ? has('reading') : has('mainResults'), // words from interviews have no table
          write: has(...REQUIRED.map((id) => `r:${id}`)),
          finish: saved,
        }
      : {
          'read-poster': allSeen(draft, 'saw', poster.areas),
          findings: filled(rowsOf(draft, 'finding'), 'text').length > 0,
          chart: Boolean(draft.picks.chart || rowsOf(draft, 'data').some((row) => row.y?.trim())) && has('chart:title') || has('visuals'), // the right kind is already chosen for the data
          design: progress.read.includes('design'),
          present: answered(draft).length >= 3,
          finish: saved,
        };
  return (Object.keys(done) as StepId[]).filter((step) => done[step]);
}

/** The filled boxes of a sheet, each under its name. */
const sheet = (draft: WorkDraft, boxes: [key: string, label: string][]) => boxes.flatMap(([key, label]) => (get(draft, key) ? [`${label}: ${get(draft, key)}`] : [])).join('\n');
const labels = (prefix: string, boxes: Record<string, string | { label: string }>) => Object.entries(boxes).flatMap(([id, box]): [string, string][] => (typeof box === 'string' ? [] : [[`${prefix}:${id}`, box.label]]));

export function projectRows(draft: WorkDraft): Row[] {
  const p = t.project;
  const method = methods.find((m) => m.id === draft.picks.method);
  const data = rowsOf(draft, 'data');
  const ys = summary(data.flatMap((row) => toNumber(row.y) ?? []));
  const names = columnNames(draft);
  return [
    { label: p.rq, text: get(draft, 'question') },
    { label: p.problem.label, text: get(draft, 'problem') },
    { label: p.concepts.label, text: get(draft, 'concepts') },
    { label: p.worth.label, text: get(draft, 'worth') },
    ...filled(rowsOf(draft, 'study'), 'source').map((s, i) => ({ label: p.study(i + 1), text: studyFields.filter((f) => s[f]?.trim()).map((f) => (f === 'source' ? s[f] : `${p.fields[f].label}: ${s[f]}`)).join('\n') })),
    { label: p.same.label, text: get(draft, 'same') },
    { label: p.differ.label, text: get(draft, 'differ') },
    { label: p.gap.label, text: get(draft, 'gap') },
    { label: 'Methodology', text: [method && methodName(method), get(draft, 'who'), get(draft, 'measure'), get(draft, 'tool'), get(draft, 'items'), get(draft, 'steps'), get(draft, 'plan'), get(draft, 'ethics')].filter(Boolean).join('\n') },
    { label: p.dataRow, text: ys ? p.dataLine(ys.n, names.y, show(ys.mean), show(ys.min), show(ys.max)) : '' },
    { label: p.reading.label, text: get(draft, 'reading') },
    { label: p.mainResults.label, text: get(draft, 'mainResults') },
    { label: p.dataLimits.label, text: get(draft, 'dataLimits') },
    ...sections.map((id) => ({ label: `Report: ${p.sections[id].name}`, text: get(draft, `r:${id}`) })),
    { label: 'Report Analysis Sheet', text: sheet(draft, [...report.parts.map(({ id, name }): [string, string] => [`sum:${id}`, name]), ...labels('an', p.analysis)]) },
    { label: 'Poster Analysis Sheet', text: sheet(draft, labels('pa', p.posterAnalysis)) },
    { label: `Poster: ${p.message.label}`, text: get(draft, 'message') },
    { label: 'Poster: Key findings', text: filled(rowsOf(draft, 'finding'), 'text').map((row) => [row.text, row.proof?.trim() && `${p.evidence}: ${row.proof}`].filter(Boolean).join('\n')).join('\n') },
    { label: `Poster: ${p.sorting}`, text: sheet(draft, (['keepIt', 'shorten', 'leaveOut'] as const).map((id) => [id, p[id].label])) },
    { label: `Poster: ${p.short.label}`, text: get(draft, 'short') },
    { label: `Poster: ${p.visuals.label}`, text: get(draft, 'visuals') },
    { label: `Poster: ${p.viewers.label}`, text: get(draft, 'viewers') },
    { label: 'Presentation Outline', text: sheet(draft, labels('talk', p.talk)) },
    ...answered(draft).map((q) => ({ label: `Q&A: ${q[t.lang]}`, text: get(draft, `say:${q.id}`) })),
  ];
}
