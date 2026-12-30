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
  opening: Opening & { title: string };
  concepts: { term: string; vi: string; text: string; more: string; ask: string; note: string }[]; // the full text, and its key note as a question with its answer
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

/** The explanation that opens the reading, before the ideas one by one. */
export type Opening = { text: string[]; points: string[] };
/** Each paragraph under its own name. The name is an old one: sentences that students highlighted are kept under it. */
export const nameOf = (i: number) => `video:${i}`;
export const opened = ({ text }: Opening) => Object.fromEntries(text.map((line, i) => [nameOf(i), line]));
