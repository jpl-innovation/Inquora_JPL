import { vagueAnswers } from '#content/question-builder/vague-words';
import { hints, isVague } from '../question.ts';
import type { WorkDraft } from '../types.ts';
import { firstChecked, lastChecked, valueOf } from './state.ts';
import type { Logic } from './type.ts';

/* The Question Builder. One block per stage, told apart by its id, which also starts its keys in the draft:
   topic, path:1 to path:3, focus:who / focus:when / focus:what, question, check. 'own' is a choice the student typed. */
export type Leaf = { id: string; name: string };
export type Direction = Leaf & { factors: Leaf[]; issues: Leaf[]; when: string[] };
export type Topic = Leaf & { about: string; directions: Direction[] };
export type TreeData = {
  topics: Topic[];
  who: (Leaf & { broad?: boolean })[];
  when: string[]; // contexts for a direction the student typed
  words: { own: string; focus: string; context: string; parts: [who: string, when: string, what: string] };
};
export type TreeBlock = TreeData & {
  type: 'tree';
  id: 'topic' | 'path' | 'focus' | 'question' | 'check';
  title: string;
  text?: string;
  if?: { of: string; is: string[] };
  sample?: { text: string; why: string };
  self?: string[];
};
export type Part = 'who' | 'when' | 'what';

const textOf = (d: WorkDraft, key: string) => d.texts[key]?.trim() ?? '';
/** The words of a choice: what was typed, or the name of the branch picked. */
const chosen = (d: WorkDraft, key: string, list: Leaf[]) => (valueOf(d, key) === 'own' ? textOf(d, key) : (list.find((x) => x.id === valueOf(d, key))?.name ?? ''));

export const topicOf = (d: WorkDraft, b: TreeData) => b.topics.find((x) => x.id === valueOf(d, 'topic'));
export const directionOf = (d: WorkDraft, b: TreeData) => topicOf(d, b)?.directions.find((x) => x.id === valueOf(d, 'path:1'));
export const optionsAt = (d: WorkDraft, b: TreeData, level: number): Leaf[] =>
  level === 1 ? (topicOf(d, b)?.directions ?? []) : ((level === 2 ? directionOf(d, b)?.factors : directionOf(d, b)?.issues) ?? []);
export const topicName = (d: WorkDraft, b: TreeData) => chosen(d, 'topic', b.topics);
export const levelName = (d: WorkDraft, b: TreeData, level: number) => chosen(d, `path:${level}`, optionsAt(d, b, level));
export const whenOptions = (d: WorkDraft, b: TreeData): Leaf[] => (directionOf(d, b)?.when ?? b.when).map((name, i) => ({ id: `w${i}`, name }));

/** The pick behind one part of the focus. The specific issue follows level 3 until the student changes it. */
export const focusPick = (d: WorkDraft, part: Part) => valueOf(d, `focus:${part}`) || (part === 'what' ? valueOf(d, 'path:3') : '');
export function focusName(d: WorkDraft, b: TreeData, part: Part): string {
  if (part === 'what' && !valueOf(d, 'focus:what')) return levelName(d, b, 3);
  return chosen(d, `focus:${part}`, part === 'who' ? b.who : part === 'when' ? whenOptions(d, b) : optionsAt(d, b, 3));
}
const low = (text: string) => text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi');

export function focusLine(d: WorkDraft, b: TreeData): string {
  const [factor, who, when, what] = [levelName(d, b, 2), focusName(d, b, 'who'), focusName(d, b, 'when'), focusName(d, b, 'what')];
  if (!factor || !who || !when || !what) return '';
  const said = low(factor).includes(low(when));
  const inner = (s: string) => s.charAt(0).toLocaleLowerCase('vi') + s.slice(1);
  const line = b.words.focus.replace('{factor}', inner(factor)).replace('{what}', inner(what)).replace('{who}', inner(who));
  return said ? `${line}.` : `${line}${b.words.context.replace('{when}', inner(when))}.`;
}

// ---- changing a choice: what no longer belongs is cleared ----

type Change = Pick<WorkDraft, 'picks' | 'texts'>;
function set(d: WorkDraft, key: string, id: string, clear: string[], text?: string): Change {
  const texts = text === undefined ? d.texts : { ...d.texts, [key]: text };
  if (valueOf(d, key) === id && (text === undefined || text.trim() === textOf(d, key))) return { picks: d.picks, texts };
  const drop = (all: Record<string, string>) => Object.fromEntries(Object.entries(all).filter(([k]) => !clear.includes(k)));
  return { picks: { ...drop(d.picks), [key]: id }, texts: drop(texts) };
}
const AFTER_DIRECTION = ['focus:when', 'focus:what'];
export const chooseTopic = (d: WorkDraft, id: string) => set(d, 'topic', id, ['path:1', 'path:2', 'path:3', ...AFTER_DIRECTION]);
/** Level 3 belongs to the direction, so changing only level 2 keeps it. */
export const chooseLevel = (d: WorkDraft, level: number, id: string, text?: string) =>
  set(d, `path:${level}`, id, level === 1 ? ['path:2', 'path:3', ...AFTER_DIRECTION] : level === 3 ? ['focus:what'] : [], text);

// ---- the review: fixed checks on what can really be seen in the words ----

export type Criterion = 'specific' | 'clear' | 'research';
export type Finding = { id: 'short' | 'no-issue' | 'who-missing' | 'who-broad' | 'when-missing' | 'vague' | 'no-mark' | 'yes-no' | 'cause'; by: Criterion; word?: string };

// \b does not understand Vietnamese letters.
const word = (list: string) => new RegExp(`(?<!\\p{L})(${list})(?!\\p{L})`, 'iu');
const GROUP = word('học sinh|sinh viên|thiếu niên|người|trẻ em|trẻ|cha mẹ|phụ huynh|giáo viên|students?|teens?|teenagers?|adolescents?|pupils?|people|children|kids|adults?|parents|teachers');
const NARROW = word('THPT|THCS|trung học|tiểu học|đại học|cấp [23]|lớp \\d+|khối \\d+|\\d+ tuổi|tuổi|high school|middle school|secondary|primary|university|college|grade \\d+|aged');
const TIME = word('trước khi ngủ|trước giờ|trước khi|ban đêm|buổi|giờ học|giờ ra chơi|cuối tuần|tuần thi|kỳ thi|ở nhà|ở trường|ở lớp|trên lớp|trong lớp|mỗi ngày|mỗi tuần|trong ngày|bedtime|before|after|during|weekends?|night|evenings?|mornings?|at school|at home|in class|school hours|each day|every day|a day|per week|exams?');
const MORE_VAGUE = word('có hại|hại|có lợi|harmful|helpful');
const MORE_CAUSE = word('why|makes?|tại sao|vì sao|làm cho');

export function review(question: string, d: WorkDraft, b: TreeData): Finding[] {
  const q = low(question);
  if (!q) return [];
  const has = (part: string) => part !== '' && q.includes(low(part));
  const found: Finding[] = [];
  const add = (id: Finding['id'], by: Criterion, w?: string) => found.push({ id, by, ...(w ? { word: w } : {}) });
  const who = focusName(d, b, 'who');
  const what = focusName(d, b, 'what');
  const notes = hints(question);
  const hint = (id: string) => notes.find((n) => n.id === id);
  const vague = hint('vague');
  const cause = hint('cause');

  if (q.split(' ').length < 6) add('short', 'specific');
  if (what && !has(what)) add('no-issue', 'specific', what);
  if (!has(who) && !GROUP.test(q)) add('who-missing', 'specific', who);
  else if (!NARROW.test(q) && !(has(who) && !isVague('who', who) && !b.who.find((x) => x.id === valueOf(d, 'focus:who'))?.broad))
    add('who-broad', 'specific', GROUP.exec(q)?.[0] ?? who);
  if (!has(focusName(d, b, 'when')) && !has(levelName(d, b, 2)) && !TIME.test(q)) add('when-missing', 'specific', focusName(d, b, 'when').replace(/^./, (c) => c.toLocaleLowerCase('vi')));

  const unclear = (vague && 'word' in vague ? vague.word : undefined) ?? MORE_VAGUE.exec(q)?.[0];
  if (unclear) add('vague', 'clear', unclear);
  if (hint('no-mark')) add('no-mark', 'clear');

  if (hint('yes-no')) add('yes-no', 'research');
  const claims = (cause && 'word' in cause ? cause.word : undefined) ?? MORE_CAUSE.exec(q)?.[0];
  if (claims) add('cause', 'research', claims);
  return found;
}

/** The focus parts that are still wide, to say so before the question is written. */
export function focusNotes(d: WorkDraft, b: TreeData): Part[] {
  const who = focusName(d, b, 'who');
  const when = focusName(d, b, 'when');
  const what = focusName(d, b, 'what');
  const wide: Part[] = [];
  if (who && (b.who.find((x) => x.id === valueOf(d, 'focus:who'))?.broad || vagueAnswers.who.includes(low(who)))) wide.push('who');
  if (valueOf(d, 'focus:when') === 'own' && when && (isVague('when', when) || /^(mạng xã hội|(dùng|sử dụng) mạng xã hội|social media( use)?)$/iu.test(when))) wide.push('when');
  const names = [topicName(d, b), levelName(d, b, 1)].map(low);
  if (valueOf(d, 'focus:what') === 'own' && what && (isVague('result', what) || names.includes(low(what)))) wide.push('what');
  return wide;
}

/** What "checked" remembers: the question and the focus it was read against, so a changed focus asks for a new look. */
export const stampOf = (d: WorkDraft, b: TreeData) => `${textOf(d, 'question')}\n${focusLine(d, b)}`;
export const questionOf = (stamp: string) => stamp.split('\n')[0]!;

function textFor(d: WorkDraft, b: TreeBlock, part?: string): string {
  if (b.id === 'topic') {
    const name = topicName(d, b);
    return part === 'name' || valueOf(d, 'topic') !== 'own' || !name ? name : `${name} (${b.words.own})`;
  }
  if (b.id === 'path') {
    const names = [1, 2, 3].map((n) => levelName(d, b, n));
    return (part === 'direction' ? [names[0]!] : [topicName(d, b), ...names]).filter(Boolean).map((s) => s.charAt(0).toLocaleUpperCase('vi') + s.slice(1)).join('\n');
  }
  if (b.id === 'focus') {
    if (part !== 'parts') return focusLine(d, b);
    return (['who', 'when', 'what'] as const).map((p, i) => `${b.words.parts[i]}: ${focusName(d, b, p)}`).join('\n');
  }
  if (b.id === 'question') {
    if (part === 'first') return questionOf(firstChecked(d, 'question'));
    return part === 'history' ? textOf(d, 'question:history') : textOf(d, 'question');
  }
  return (b.self ?? []).filter((_, i) => valueOf(d, `check:${i}`) === 'yes').join('\n');
}

function done(d: WorkDraft, b: TreeBlock): boolean {
  if (b.id === 'topic') return topicName(d, b) !== '';
  if (b.id === 'path') return [1, 2, 3].every((n) => levelName(d, b, n) !== '');
  if (b.id === 'focus') return (['who', 'when', 'what'] as const).every((p) => focusName(d, b, p) !== '');
  if (b.id === 'question') return textOf(d, 'question') !== '' && lastChecked(d, 'question') === stampOf(d, b);
  return true; // the checklist is the student's own look, never a gate
}

// No units: nothing here is right or wrong.
export const treeLogic: Logic<TreeBlock> = { done, text: textFor, units: () => [] };
