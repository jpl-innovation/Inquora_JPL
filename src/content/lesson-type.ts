import type { Tone } from '../components/art/cover.tsx';
import type { Ref } from '../lib/citation.ts';
import type { LessonStep, Rubric } from '../lib/types.ts';

/** The reading of lessons 3 to 5, from the team's lecture notes, in shorter sentences. */
export type LessonContent = {
  titles: Record<LessonStep, string>;
  tryIt: string; // the heading of the quiz under the reading
  lead: string;
  goalsTitle?: string;
  goals: string[];
  parts: { term: string; vi: string; text: string; tone: Tone | 'mint'; samples?: { name: string; text: string | Ref }[] }[]; // the whole idea, on the first screen
  first: { label: string; hint: string; placeholder: string; tips?: string[] }; // what the student thinks before the lesson
  opening: Opening;
  concepts: { term: string; vi: string; said: Said[]; ask: string; note: string }[]; // the full text, and its key note as a question with its answer
  words: Word[]; // hard words of the practice that are not ideas of the lesson themselves
  rubric: Rubric<string>;
  reflection: { label: string; hint: string; tips?: string[] };
};
/** The team's answer to a written task, and why it is a good one. */
export type Suggestion = { parts: { term: string; text: string }[]; why: string[] };
export type Word = { term: string; vi: string; meaning: string };
/** Things to sort, with the answer INQUORA would give and why. */
export type Item = { id: string; text: string; vi?: string; answer: string; why: string }; // vi: what an English sentence means, for a Vietnamese page
export type Kind = { id: string; name: string; vi: string; meaning: string };

/** One idea on one line, after the word it is about. */
export type Point = { term?: string; text: string };
/** A paragraph, or a list with one idea per line. */
export type Said = string | Point[];
/** One part of a lecture with its key note, a question and its answer. `names` are the names its first pieces had before: sentences that students highlighted are kept under them. */
export type Row = { id: string; names?: string[]; title: string; sub?: string; letter?: string; said: Said[]; ask: string; note: string };
/** The explanation that opens the reading, before the ideas one by one. */
export type Opening = { title: string; lead: string; parts: Pick<Row, 'title' | 'said' | 'ask' | 'note'>[] };

/** The name under which a piece of a row is highlighted. */
export const spot = ({ id, names }: Pick<Row, 'id' | 'names'>, i: number) => `${id}:${names?.[i] ?? i}`;
/** The parts of a lecture are numbered the way the team numbers them: I, II, III. */
export const numbered = (i: number, title: string) => `${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i]}. ${title}`;

const plain = (said: Said) => (typeof said === 'string' ? said : said.map(({ term, text }) => (term ? `${term}: ${text}` : text)).join(' '));
/** What a row says the word means, for the word list. A sentence that ends in a colon takes its list with it. */
export const meaningOf = ([first, next]: Said[]) => (typeof first === 'string' && first.endsWith(':') ? `${first} ${plain(next!)}` : plain(first!));
