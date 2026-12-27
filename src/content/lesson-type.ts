import type { Tone } from '../components/art/cover.tsx';
import type { LessonStep, Rubric } from '../lib/types.ts';

/** The reading of lessons 3 to 5, from the team's lecture notes, in shorter sentences. */
export type LessonContent = {
  titles: Record<LessonStep, string>;
  lead: string;
  goals: string[];
  parts: { term: string; vi: string; text: string; tone: Tone | 'mint' }[]; // the whole idea, on the first screen
  first: { label: string; hint: string; placeholder: string; tips?: string[] }; // what the student thinks before the lesson
  video: { recorded: string | null; transcript: string[]; keyPoints: string[] };
  concepts: { term: string; vi: string; text: string; example?: string; note: string }[];
  words: Word[]; // hard words of the practice that are not ideas of the lesson themselves
  rubric: Rubric<string>;
  reflection: { label: string; hint: string; tips?: string[] };
};
/** The team's answer to a written task, and why it is a good one. */
export type Suggestion = { parts: { term: string; text: string }[]; why: string[] };
export type Word = { term: string; vi: string; meaning: string };
/** Things to sort, with the answer INQUORA would give and why. */
export type Item = { id: string; text: string; answer: string; why: string };
export type Kind = { id: string; name: string; vi: string; meaning: string };

/** What is said in a video, each part under its own name. */
export const spoken = (video: { transcript: string[] }) => Object.fromEntries(video.transcript.map((line, i) => [`video:${i}`, line]));
