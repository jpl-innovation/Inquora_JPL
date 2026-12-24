import type { Tone } from '../components/art/cover.tsx';
import type { LessonStep, Rubric } from '../lib/types.ts';

/** The reading of lessons 3 to 5, from the team's lecture notes, in shorter sentences. */
export type LessonContent = {
  titles: Record<LessonStep, string>;
  lead: string;
  goals: string[];
  parts: { term: string; vi: string; text: string; tone: Tone | 'mint' }[]; // the whole idea, on the first screen
  first: { label: string; hint: string; placeholder: string }; // what the student thinks before the lesson
  video: { recorded: string | null; transcript: string[]; keyPoints: string[] };
  concepts: { term: string; vi: string; text: string; example?: string; note: string }[];
  rubric: Rubric<string>;
  reflection: { label: string; hint: string };
};
/** Things to sort, with the answer INQUORA would give and why. */
export type Item = { id: string; text: string; answer: string; why: string };
export type Kind = { id: string; name: string; vi: string; meaning: string };
