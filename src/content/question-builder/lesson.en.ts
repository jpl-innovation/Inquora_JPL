import type { QuestionCriterion, Rubric } from '../../lib/types.ts';
import type { Opening, Word } from '../lesson-type.ts';
import { example as viExample } from './lesson.ts';

export { scoreNames } from './lesson.ts';

export const example = {
  ...viExample,
  problem: 'It is not clear how social media use before bedtime is linked to high school students’ sleep.',
};

export const goals = [
  'Tell apart a topic, a research problem and a research question',
  'Narrow a topic by population, context and specific issue',
  'Write your own research question that you can answer',
];

/** The explanation that opens the reading, before the ideas one by one. */
export const opening: Opening = {
  title: 'Research topic, problem and question',
  lead: 'A first idea usually goes through three steps: a topic, a problem, and only then a research question. Let’s take those steps with a familiar topic: social media.',
  parts: [
    {
      title: 'Research topic',
      said: [
        'A topic is a broad area you want to explore.',
        [
          { term: 'Example', text: 'Social media.' },
          { term: 'Why it is not enough', text: 'There are thousands of documents about social media. With only a topic, you do not yet know which side of it you want to explore.' },
        ],
      ],
      ask: 'Is a topic enough to start your research?',
      note: 'Not yet. A topic is still too broad.',
    },
    {
      title: 'Research problem',
      said: [
        'A problem is something in the topic that is not clear yet and is worth finding out. It often starts with something you notice.',
        [
          { term: 'You notice', text: 'Some of your classmates are on their phones late into the night and seem tired the next morning.' },
          { term: 'You wonder', text: 'Is using social media before bedtime linked to sleep quality?' },
        ],
      ],
      ask: 'Where do you find a research problem?',
      note: 'In something you have noticed but cannot explain yet.',
    },
    {
      title: 'Research question',
      said: [
        'A research question says exactly what you want to find out. It tells you which data to collect and analyse.',
        [
          { term: 'Example', text: 'How is social media use before bedtime related to sleep quality among high school students?' },
        ],
      ],
      ask: 'How is a research question different from a topic?',
      note: 'It is specific, and you can answer it with data.',
    },
    {
      title: 'A good research question',
      said: [
        [
          { term: 'Specific and clear', text: 'Readers know who and what you are asking about.' },
          { term: 'The right size', text: 'You can answer it in the time you have.' },
          { term: 'More than “yes” or “no”', text: 'Ask “how” to find out more.' },
          { term: 'Careful with “causes”', text: 'A survey that asks people only once can show whether two things are related. It cannot show which one causes which. That is why the question above says “related to”.' },
        ],
      ],
      ask: 'Is “related to” the same as “causes”?',
      note: 'No. Two things can be related without one causing the other.',
    },
  ],
};

export const concepts = [
  {
    term: 'Research topic',
    meaning: 'A broad area that you are interested in.',
    example: example.topic,
    lang: 'en' as const,
    more: 'How to spot it: it is only a phrase. There is nothing to answer yet, so you don’t know what to look for.',
  },
  {
    term: 'Research problem',
    meaning: 'Something in that topic that is not clear yet and is worth finding out.',
    example: example.problem,
    lang: 'en' as const,
    more: 'How to spot it: you can say what is not known and why it is worth knowing. It is still not a question.',
  },
  {
    term: 'Research question',
    meaning: 'A specific question that you can answer with data.',
    example: example.question,
    lang: 'en' as const,
    more: 'How to spot it: when you read it, you know who to ask, what to ask, and where or when. The answer is not already inside the question.',
  },
];

export const narrowing = [
  { term: 'Population', meaning: 'Who you study', text: 'The group of people or things you want to find out about.', example: 'Grade 10 students' },
  { term: 'Context', meaning: 'The setting', text: 'The place, time or situation in which the research is carried out.', example: 'during exam week' },
  { term: 'Specific Issue', meaning: 'The exact focus', text: 'The specific problem or relationship you want to explore.', example: 'social media use before bedtime and sleep quality' },
];

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Variable', vi: 'a thing that differs', meaning: 'Something that can be different from person to person, for example hours of sleep.' },
  { term: 'Outcome', vi: 'the result you check', meaning: 'The result you measure to see whether it is linked to the variable you are studying.' },
  { term: 'Survey', vi: 'asking many people', meaning: 'Asking many people the same set of questions.' },
  { term: 'Data', vi: 'what you record', meaning: 'What you write down: numbers, answers, things you observe.' },
  { term: 'Related to', vi: 'linked with', meaning: 'Two things change together. It does not say which one causes which.' },
];

export const rubric: Rubric<QuestionCriterion> = {
  'topic-specificity': {
    name: 'Topic Specificity',
    meaning: 'How specific the topic is',
    levels: {
      1: 'The question only names a broad topic, for example “social media”.',
      2: 'The question names one part of the topic, but is still missing a group of people, a situation or a clear outcome.',
      3: 'The question clearly names a factor, an outcome and a group of people. The situation is still a bit general.',
      4: 'The question clearly names the factor, outcome, group and situation. The reader does not have to guess.',
    },
  },
  researchability: {
    name: 'Researchability',
    meaning: 'Whether it can be researched',
    levels: {
      1: 'I don’t know what data I need yet, or the question only asks for an opinion on right or wrong.',
      2: 'I know what kind of data I need, but it is hard to collect with the time and resources I have.',
      3: 'I can collect most of the data with surveys, interviews or observation in places I can get to.',
      4: 'I know who I will ask, what I will measure and how. It is safe and I have enough time.',
    },
  },
  'question-clarity': {
    name: 'Question Clarity',
    meaning: 'How clear the question is',
    levels: {
      1: 'The reader does not know what I am asking.',
      2: 'The reader gets the main idea, but the question still has vague words like “good”, “bad” or “people”.',
      3: 'The reader understands it on the first read. One part could still be shorter.',
      4: 'A classmate reads it once and can say exactly what I want to ask.',
    },
  },
};
