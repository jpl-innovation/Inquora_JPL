import type { QuestionCriterion, Rubric } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';
import { example as viExample } from './lesson.ts';

export { scoreNames } from './lesson.ts';

export const example = {
  ...viExample,
  problem: 'It is not clear how social media use before bedtime is linked to high school students’ sleep.',
};

export const goals = [
  'tell apart a topic, a research problem and a research question',
  'narrow a topic by population, context and specific issue',
  'write your own research question that you can answer',
];

export const video = {
  recorded: null as string | null, // the address of the video once it exists
  transcript: [
    'Hi. In this lesson, you will turn something you are curious about into a research question.',
    'Let’s start with two words: social media. That is a very broad topic. You could read for a long time and still not know what you are looking for.',
    'Now, say you see some classmates scrolling on their phones late at night, and they look very tired the next morning. You wonder if the two things are linked. That is a research problem: something that is not clear yet and is worth finding out.',
    'Last comes the research question, a question you can answer with data. For example: How is social media use before bedtime related to sleep quality among high school students? It asks how using social media before bed is linked to how well students sleep.',
    'To go from a topic to a question, you narrow three things. Population is the people you study. Context is the place, time or situation. Specific issue is the exact thing you look at.',
    'Notice the words “related to”. They ask about a link. A survey can show that two things go together, but it cannot prove that one causes the other.',
    'In the Simulation, you will narrow your topic. Feedback from fictional classmates will help you spot what is still unclear.',
  ],
  keyPoints: [
    'A research topic is broad. A research problem is something you still need to understand. A research question is something you can answer with data.',
    'Narrow three things: population, context and specific issue.',
    '“Related to” is not the same as “causes”.',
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
  { term: 'Population', meaning: 'who you study', question: 'Who are you finding out about?', example: 'Grade 10 students' },
  { term: 'Context', meaning: 'the setting', question: 'Where, when, in what situation?', example: 'during exam week' },
  { term: 'Specific issue', meaning: 'the exact problem', question: 'What exactly are you looking at?', example: 'social media use before bedtime and sleep quality' },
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
