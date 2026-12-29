import brief from '#content/missions/brief-mission';
import chart from '#content/missions/chart-studio';
import citation from '#content/missions/citation-mission';
import data from '#content/missions/data-lab';
import evidence from '#content/missions/evidence-mission';
import findings from '#content/missions/findings-selector';
import lab from '#content/missions/question-lab';
import literature from '#content/missions/literature-studio';
import method from '#content/missions/method-designer';
import paper from '#content/missions/paper-detective';
import poster from '#content/missions/poster-explorer';
import question from '#content/missions/question-mission';
import report from '#content/missions/report-explorer';
import { toNumber } from '../data.ts';
import { causeWord, copiedRuns } from '../hints.ts';
import type { Row } from '../profile.ts';
import type { MilestoneSlug, WorkDraft } from '../types.ts';
import { chartLogic } from './chart.ts';
import { exploreLogic } from './explore.ts';
import { MISSIONS, type MissionId } from './ids.ts';
import { sheetLogic } from './sheet.ts';
import { firstChecked, isFresh, lastChecked, valueOf, wasChecked } from './state.ts';
import { treeLogic } from './tree.ts';
import type { AskBlock, Block, Logic, Mission, NumberBlock, OrderBlock, ReadBlock, Rule, SortBlock, SortCard, Stage, Unit, WriteBlock } from './type.ts';

// shortcut: every page that shows saved work loads the words of every mission. Load them one by one if the pages get slow to open.
export const missions: Record<MissionId, Mission> = {
  'question-mission': question, 'paper-detective': paper, 'evidence-mission': evidence, 'citation-mission': citation, 'brief-mission': brief,
  'report-explorer': report, 'question-lab': lab, 'literature-studio': literature, 'method-designer': method, 'data-lab': data,
  'poster-explorer': poster, 'findings-selector': findings, 'chart-studio': chart,
};
export const missionsOf = (lesson: MilestoneSlug) => MISSIONS.filter((id) => missions[id].lesson === lesson);

/** Words without the marks around hard ones. */
export const plainWords = (text: string) => text.replace(/\[\[(?:([^\]|]+)\|)?([^\]]+)\]\]/g, (_, shown, word) => shown ?? word);

// ---- one kind of block at a time ----

const list = (value: string) => value.split(',').filter(Boolean);
const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
export const askRight = (block: AskBlock, value: string) => same(list(value), block.options.filter((o) => o.right).map((o) => o.id));

export const placeOf = (draft: WorkDraft, block: SortBlock, card: string) => valueOf(draft, `${block.id}:${card}`);
export const cardRight = (card: SortCard, place: string) => card.answer.includes(place);
/** Where every card lies now, as one value, so that it can be checked in one go. */
export const placesOf = (draft: WorkDraft, block: SortBlock) => block.cards.map((card) => placeOf(draft, block, card.id)).join(',');
/** With room for only a few cards in each place, the full places count, not the cards left over. */
const hasRoom = (block: SortBlock) => block.kinds.some((kind) => kind.room);
export const sortLeft = (draft: WorkDraft, block: SortBlock) =>
  hasRoom(block)
    ? block.kinds.reduce((sum, { id, room = 0 }) => sum + room - block.cards.filter((card) => placeOf(draft, block, card.id) === id).length, 0)
    : block.cards.filter((card) => !placeOf(draft, block, card.id)).length;

export const orderOf = (draft: WorkDraft, block: OrderBlock) => {
  const kept = list(valueOf(draft, block.id));
  return same(kept, block.items.map((item) => item.id)) ? kept : block.items.map((item) => item.id);
};
export const numberRight = (block: NumberBlock, value: string) => {
  const n = toNumber(value);
  return n !== null && Math.abs(n - block.answer) <= (block.near ?? 0) + 1e-9;
};

const wordsIn = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
/** The first thing each rule finds, in the order they were written. `foreign`: leaves out the rules that look for words of the page's language. */
export function remarks(rules: Rule[] = [], text: string, foreign = false): string[] {
  return rules.filter((r) => !foreign || (r.rule !== 'like' && r.rule !== 'unlike')).flatMap((r) => {
    let word: string | null | undefined;
    if (r.rule === 'cause') word = causeWord(text);
    else if (r.rule === 'copied') word = copiedRuns(r.from, text)[0];
    else if (r.rule === 'short') word = wordsIn(text) < r.least ? String(wordsIn(text)) : null;
    else {
      const found = text.normalize('NFC').match(new RegExp(r.re, 'iu'));
      word = r.rule === 'like' ? found?.[0] : found ? null : '';
    }
    return word === null || word === undefined ? [] : [r.say.replaceAll('{word}', word)];
  });
}

const ask: Logic<AskBlock> = {
  done: (d, b) => wasChecked(d, b.id),
  text: (d, b) => list(valueOf(d, b.id)).map((id) => b.options.find((o) => o.id === id)?.text ?? '').join('\n'),
  units: (d, b) => (wasChecked(d, b.id) ? [{ name: b.question, first: askRight(b, firstChecked(d, b.id)), now: askRight(b, lastChecked(d, b.id)) }] : []),
};
const sort: Logic<SortBlock> = {
  done: (d, b) => wasChecked(d, b.id),
  text: (d, b, part) => {
    const inside = (kind: string) => b.cards.filter((card) => placeOf(d, b, card.id) === kind).map((card) => card.text);
    if (part) return inside(part).join('\n');
    return b.kinds.flatMap((kind) => (inside(kind.id).length ? [`${kind.name}: ${inside(kind.id).join(' ')}`] : [])).join('\n');
  },
  units: (d, b) => {
    if (!wasChecked(d, b.id)) return [];
    const [first, now] = [firstChecked(d, b.id).split(','), lastChecked(d, b.id).split(',')];
    return b.cards.map((card, i) => ({ name: card.short, first: cardRight(card, first[i] ?? ''), now: cardRight(card, now[i] ?? '') }));
  },
};
const order: Logic<OrderBlock> = {
  done: (d, b) => wasChecked(d, b.id),
  text: (d, b) => orderOf(d, b).map((id) => b.items.find((item) => item.id === id)!.text).join('\n'),
  units: (d, b) => (wasChecked(d, b.id) ? [{ name: b.title, first: firstChecked(d, b.id) === b.answer.join(','), now: lastChecked(d, b.id) === b.answer.join(',') }] : []),
};
const number: Logic<NumberBlock> = {
  done: (d, b) => wasChecked(d, b.id),
  text: (d, b) => (valueOf(d, b.id) ? `${b.question} ${valueOf(d, b.id)}${b.unit ? ` ${b.unit}` : ''}` : ''),
  units: (d, b) => (wasChecked(d, b.id) ? [{ name: b.question, first: numberRight(b, firstChecked(d, b.id)), now: numberRight(b, lastChecked(d, b.id)) }] : []),
};
const written = (d: WorkDraft, id: string) => d.texts[id]?.trim() ?? '';
const write: Logic<WriteBlock> = {
  done: (d, b) => written(d, b.id) !== '' && (!b.rules || wasChecked(d, b.id)),
  text: (d, b) => written(d, b.id),
  units: () => [],
};
const read: Logic<ReadBlock> = { done: () => true, text: (_, b) => (b.text ?? []).map(plainWords).join('\n'), units: () => [] };

const logics = { read, ask, sort, order, number, write, tree: treeLogic, explore: exploreLogic, sheet: sheetLogic, chart: chartLogic };
const logicOf = (block: Block) => logics[block.type] as Logic<Block>;

// ---- the whole mission ----

const every = (mission: Mission) => mission.stages.flatMap((stage) => stage.blocks);
/** The blocks of a stage that are there for this student. */
export const shownIn = (draft: WorkDraft, stage: Stage) => stage.blocks.filter((block) => !block.if || block.if.is.some((id) => list(valueOf(draft, block.if!.of)).includes(id)));
export const nameOfBlock = (block: Block) => plainWords(('question' in block && block.question) || ('label' in block && block.label) || block.title || block.id);
export const blockNames = (mission: Mission) => Object.fromEntries(every(mission).map((block) => [block.id, nameOfBlock(block)]));
export const openIn = (draft: WorkDraft, stage: Stage) => shownIn(draft, stage).filter((block) => !logicOf(block).done(draft, block));
export const missionGaps = (id: MissionId) => (draft: WorkDraft) => missions[id].stages.flatMap((stage) => openIn(draft, stage).map((block) => block.id));

export function answerOf(mission: Mission, draft: WorkDraft, id: string): string {
  const [name = '', part] = id.split('/');
  const block = every(mission).find((b) => b.id === name);
  const there = block && mission.stages.some((stage) => shownIn(draft, stage).includes(block));
  return there ? logicOf(block).text(draft, block, part).trim() : '';
}
export function missionTitle(id: MissionId, draft: WorkDraft): string {
  const { name } = missions[id].piece;
  return 'text' in name ? name.text : answerOf(missions[id], draft, name.of).split('\n')[0]!;
}
export const missionRows = (id: MissionId, draft: WorkDraft): Row[] =>
  missions[id].piece.rows.map(({ label, of }) => ({ label, text: of.map((x) => answerOf(missions[id], draft, x)).filter(Boolean).join('\n') }));

/** How it went: right the first time, and what is worth another look. */
export function tally(mission: Mission, draft: WorkDraft): { first: number; all: number; again: { stage: Stage; names: string[] }[] } {
  const units: { stage: Stage; unit: Unit }[] = mission.stages.flatMap((stage) => shownIn(draft, stage).flatMap((block) => logicOf(block).units(draft, block).map((unit) => ({ stage, unit }))));
  const again = mission.stages.flatMap((stage) => {
    const names = units.filter((x) => x.stage === stage && !x.unit.now).map((x) => plainWords(x.unit.name));
    return names.length ? [{ stage, names }] : [];
  });
  return { first: units.filter((x) => x.unit.first).length, all: units.length, again };
}
export { firstChecked, isFresh, lastChecked, valueOf, wasChecked };
