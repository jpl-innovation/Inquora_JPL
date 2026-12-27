import type { ArtName } from '../../components/art/cover-art.tsx';
import type { Tone } from '../../components/art/cover.tsx';
import type { MilestoneSlug, WorkDraft } from '../types.ts';
import type { ChartBlock } from './chart.ts';
import type { ExploreBlock } from './explore.ts';
import type { SheetBlock } from './sheet.ts';
import type { TreeBlock } from './tree.ts';

/* A mission is written as data: stages, one screen each, made of blocks. In `text`, `why`, `then` and `say`, [[word]] or
   [[shown|word]] marks a hard word: pressing it shows its meaning, from `terms` in content/paper.ts. */

export type MateId = 'linh' | 'khoi' | 'an';
export type PaperPart = 'background' | 'question' | 'method' | 'findings' | 'limits';
type Base = {
  id: string;
  title?: string;
  if?: { of: string; is: string[] }; // only there when the student chose one of these in an earlier `ask`
};
export type ReadBlock = Base & {
  type: 'read';
  source?: string; // where it comes from, such as "Results, Table 2"
  text?: string[];
  rows?: [name: string, value: string][];
  table?: { caption: string; head: string[]; rows: string[][] };
  paper?: PaperPart[]; // parts of the short version of the real paper
  board?: boolean; // big, like a claim on the board
};
export type AskOption = {
  id: string;
  text: string;
  right?: boolean;
  why: string;
  then?: string; // what happens next in the story
};
export type AskBlock = Base & { type: 'ask'; question: string; text?: string; many?: boolean; who?: MateId; options: AskOption[] };
export type SortKind = { id: string; name: string; vi: string; room?: number };
export type SortCard = { id: string; short: string; text: string; source?: string; answer: string[]; why: string };
export type SortBlock = Base & { type: 'sort'; title: string; text?: string; kinds: SortKind[]; cards: SortCard[] };
export type OrderBlock = Base & { type: 'order'; title: string; text?: string; items: { id: string; text: string }[]; answer: string[]; why: string };
export type NumberBlock = Base & { type: 'number'; question: string; text?: string; answer: number; near?: number; unit?: string; how: string; why: string };
/** Something fixed to look for in the student's own words. It points at a place to look again; it never scores. */
export type Rule =
  | { rule: 'cause'; say: string } // a word that says one thing makes another happen. {word} is that word
  | { rule: 'copied'; from: string; say: string } // five or more words in a row from the original. {word} is the run
  | { rule: 'short'; least: number; say: string } // fewer words than this
  | { rule: 'like' | 'unlike'; re: string; say: string }; // the text does, or does not, match. {word} is what matched
export type WriteBlock = Base & {
  type: 'write';
  label: string;
  hint?: string;
  tips?: string[]; // up to three questions that open under the box
  rows?: number;
  max?: number;
  rules?: Rule[];
  good?: string; // said when no rule finds anything
  sample?: { text: string; why: string }; // shown after the student has written
  self?: string[]; // what the student checks
  insert?: { name: string; of: string }[]; // earlier answers that can be put into the box
};
export type Block = ReadBlock | AskBlock | SortBlock | OrderBlock | NumberBlock | WriteBlock | TreeBlock | ExploreBlock | SheetBlock | ChartBlock;
export type Stage = { id: string; name: string; title: string; say: { who: MateId; text: string }; blocks: Block[] };
export type Mission = {
  lesson: MilestoneSlug;
  tone: Tone;
  art: ArtName;
  minutes: string;
  real: boolean; // built on the real paper, so the credit line is shown. Otherwise `note` says what is made up
  note: string;
  stages: Stage[];
  /** What the student takes home. `of` is the id of a block, or "sort-block/kind" for the cards in one place. */
  piece: { title: string; name: { of: string } | { text: string }; rows: { label: string; of: string[] }[] };
  close: string; // the one thing to remember
};

/** One thing that was right or not the first time it was checked. */
export type Unit = { name: string; first: boolean; now: boolean };
/** What the mission has to know about a kind of block. */
export type Logic<B> = { done: (draft: WorkDraft, block: B) => boolean; text: (draft: WorkDraft, block: B, part?: string) => string; units: (draft: WorkDraft, block: B) => Unit[] };
