import type { MissionId } from './missions/ids.ts';

export type Lang = 'en' | 'vi';

/** How the student wants to be called and drawn. */
export type Hair = 'short' | 'linh' | 'khoi' | 'an';
export type Shirt = 'coral' | 'sky' | 'yellow' | 'green' | 'mint';
export type Me = { name: string; hair: Hair; shirt: Shirt };
/** What the student said on the first visit. Empty when they passed over the questions. */
export type Start = {
  level?: 'new' | 'first' | 'some';
  work?: 'learn' | 'school' | 'contest' | 'own';
  start?: 'question' | 'sources' | 'evidence' | 'writing' | 'project' | 'unsure';
};
export type Words = Record<Lang, string>;

// Lessons
export type MilestoneSlug =
  | 'question-builder'
  | 'source-detective'
  | 'evidence-challenge'
  | 'citation-clinic'
  | 'knowledge-brief'
  | PathSlug;
export type PathSlug = 'research-report' | 'research-poster';
export type LessonStep =
  | 'intro'
  | 'concepts'
  | 'case-study'
  | 'simulation'
  | 'self-assessment'
  | 'reflection'
  | 'save';
export type ReportStep = 'read-report' | 'ask' | 'literature' | 'method' | 'data' | 'write';
export type PosterStep = 'read-poster' | 'findings' | 'chart' | 'design' | 'present';
/** The three steps of a lesson that is one long reading, one practice and a look back. Lesson 2 has them first. */
export type ShortStep = 'read' | 'practise' | 'look-back';
/** The pathways of Stage 2 open on the list of their lessons. */
export type StepId = LessonStep | ShortStep | ReportStep | PosterStep | 'lessons' | 'finish';
export type Score = 1 | 2 | 3 | 4;
export type Rubric<C extends string> = Record<C, { name: string; meaning: string; levels: Record<Score, string> }>;
export type Milestone = {
  slug: MilestoneSlug;
  title: string;
  skill: string;
  exercise: string;
};

// Topic branches
export type Choice = {
  id: string | null; // null when the student typed it
  name: Words; // short, for the tree
  phrase: Words; // the words used inside a question
};
export type Option = Choice & { id: string };
export type Several<T> = [T, T, ...T[]];
export type Asks = [what: string | null, result: string | null, who: string | null, when: string | null];
export type Area = Option & {
  factors: Several<Option>;
  outcomes: Several<Option>;
  example: Words; // a place or time, used by the landing demo
};
export type StarterTopic = Option & {
  opening: Words; // a vague question; {braces} mark the vague words
  asks: Asks;
  areas: Several<Area>;
};
export type Path = [topic?: Choice, area?: Choice, factor?: Choice, outcome?: Choice];

// Reading
export type Highlight = { block: string; lang: Lang; quote: string; nth: number };

// Drafts
export type QuestionCriterion = 'topic-specificity' | 'researchability' | 'question-clarity';
export type Check = 'specific' | 'clear' | 'researchable';
export type QuestionDraft = {
  lang: Lang; // the language of the suggested question
  firstQuestion: string;
  path: Path;
  population: string;
  context: string;
  issue: string;
  question: string; // the student's own words, never overwritten
  reviewAgain: boolean; // true after a branch change
  checks: Record<Check, boolean>;
  scores: Partial<Record<QuestionCriterion, Score>>;
  reflection: string;
  usefulTo: string;
  helpUsed: string;
};
export type Slot = 'lesson' | 'exercise';

// Sources
export type Craap = 'currency' | 'relevance' | 'authority' | 'accuracy' | 'purpose';
export type SourceId = 'journal' | 'report' | 'website' | 'book' | 'news';
export type SourceGroup = 'academic' | 'institutional' | 'general';
export type Clue = {
  text: string; // the line printed in the source
  found: string; // what it tells a careful reader
  fair: [lowest: Score, highest: Score];
  why: string;
};
export type Source = {
  id: SourceId;
  group: SourceGroup;
  kind: string;
  year: number;
  title: string;
  publisher: string;
  order: Craap[]; // how the lines are laid out on its page
  clues: Record<Craap, Clue>;
  strength: string;
  limit: string;
  use: string;
  rank: number; // how far it can carry this one research question
};
export type SourceCriterion = 'inspection' | 'use-of-evidence' | 'justified-choice';
export type Ratings = Partial<Record<Craap, Score>>;
export type SourceDraft = {
  firstStop: string; // where the student looked before this lesson
  picked: SourceId[]; // at most two
  ratings: Partial<Record<SourceId, Ratings>>;
  chosen: SourceId | null;
  why: string;
  doubt: string;
  tradeOff: string;
  compared: boolean; // true once the student has asked to see INQUORA's reading
  scores: Partial<Record<SourceCriterion, Score>>;
  reflection: string;
  helpUsed: string;
};

// Worksheets: lessons 3 to 5, the Stage 2 project and the missions all keep their work in this one shape.
export type LessonWork = 'evidence-argument' | 'citation-record' | 'knowledge-brief' | 'research-project';
export type WorkKind = LessonWork | MissionId;
export type Fields = Record<string, string>;
export type WorkDraft = {
  texts: Fields; // what the student wrote
  picks: Fields; // what the student chose, by the id of the thing that was asked
  list: Fields[]; // references, or the rows of a project, told apart by `row`
  scores: Partial<Record<string, Score>>;
  reflection: string;
  helpUsed: string;
};

// Progress, kept apart from drafts and saved work
export type LessonProgress = {
  step: StepId;
  read: StepId[];
  seconds: number;
  savedId: string | null;
  completedAt: string | null;
};
export type ExerciseId = 'topic-tree' | 'evaluation-table' | 'evidence-workspace' | 'citation-builder' | 'brief-editor' | 'research-project' | MissionId;
export type ExerciseProgress = { savedId: string | null; finishedAt: string | null };

// Saved work, told apart by `kind`.
type Saved<K extends string> = { id: string; kind: K; createdAt: string; updatedAt: string; madeIn: Slot };
export type InquiryProfile = Saved<'inquiry-profile'> &
  Omit<QuestionDraft, 'path' | 'reviewAgain'> & { path: Required<Path> };
export type SourceSheet = Saved<'source-sheet'> &
  Omit<SourceDraft, 'picked' | 'chosen'> & { exercise: 'evaluation-table'; picked: [SourceId, SourceId]; chosen: SourceId };
export type Worksheet = Saved<WorkKind> & WorkDraft;
export type SavedOutput = InquiryProfile | SourceSheet | Worksheet;

/** What a friend wrote back about a saved piece of work. */
export type Feedback = { from: string; at: string; scores: Partial<Record<string, Score>>; good: string; ask: string };
/** How a piece of work read before it was changed. */
export type Version = { at: string; text: string };

export type WriteProblem = 'blocked' | 'full';
export type WriteResult = { ok: true } | { ok: false; why: WriteProblem };
export type ReadResult<T> = { ok: true; value: T | null } | { ok: false; why: 'blocked' | 'unreadable' };
