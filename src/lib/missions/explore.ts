import type { WorkDraft } from '../types.ts';
import { firstChecked, lastChecked, valueOf, wasChecked } from './state.ts';
import type { AskBlock, AskOption, Logic } from './type.ts';

/** One part that opens: what is written in it, what it is for, how it is done well, a common mistake and a quick question. */
export type ExplorePart = {
  id: string;
  name: string; // the English name of the section
  vi: string; // what it means
  text: string[];
  quote?: string; // one sentence from the original article, word for word
  chart?: { caption: string; bars: { label: string; value: number; shown: string }[]; note: string }; // value is a percentage
  role: string;
  well: string;
  mistake: string;
  question: string;
  options: AskOption[];
};
export type ExploreBlock = {
  type: 'explore';
  id: string;
  title: string;
  text?: string;
  layout: 'report' | 'poster';
  parts: ExplorePart[];
  if?: { of: string; is: string[] };
};

/** The quick question of a part, as an ordinary question, so that it looks and counts like every other one. */
export const askOf = (block: ExploreBlock, part: ExplorePart): AskBlock => ({ type: 'ask', id: `${block.id}:${part.id}`, question: part.question, options: part.options });
export const openedKey = (block: ExploreBlock, part: ExplorePart) => `${block.id}:${part.id}:open`;
export const answeredRight = (part: ExplorePart, value: string) => part.options.some((o) => o.right && o.id === value);

const idOf = (block: ExploreBlock, part: ExplorePart) => askOf(block, part).id;
const answered = (d: WorkDraft, b: ExploreBlock) => b.parts.filter((part) => wasChecked(d, idOf(b, part)));

export const exploreLogic: Logic<ExploreBlock> = {
  // A question can only be answered in an opened part, so this also means that every part was opened.
  done: (d, b) => answered(d, b).length === b.parts.length,
  text: (d, b, only) =>
    b.parts
      .filter((part) => !only || part.id === only)
      .flatMap((part) => {
        const said = part.options.find((o) => o.id === valueOf(d, idOf(b, part)));
        return said ? [`${part.name}: ${said.text}`] : [];
      })
      .join('\n'),
  units: (d, b) =>
    answered(d, b).map((part) => ({
      name: `${part.name}: ${part.question}`,
      first: answeredRight(part, firstChecked(d, idOf(b, part))),
      now: answeredRight(part, lastChecked(d, idOf(b, part))),
    })),
};
