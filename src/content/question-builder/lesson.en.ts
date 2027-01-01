import type { QuestionCriterion, Rubric } from '../../lib/types.ts';
import type { Opening, Word } from '../lesson-type.ts';
import { example as viExample } from './lesson.ts';

export { scoreNames } from './lesson.ts';

export const example = {
  ...viExample,
  problem: 'It is not clear how social media use before bedtime is linked to high school students’ sleep quality.',
};

export const goals = [
  'Tell apart a topic, a research problem and a research question',
  'Narrow a topic by population, context and specific issue',
  'Write your own research question that you can answer',
];

/** The explanation that opens the reading, before the ideas one by one. */
export const opening: Opening = {
  title: 'Research topic, problem and question',
  lead: 'A research idea usually has to go through several steps before it becomes a specific question that you can answer with data. Let’s start with a familiar topic: social media.',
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
      note: 'Not yet. A topic is only a broad area. You still need a problem and a question.',
    },
    {
      title: 'Research problem',
      said: [
        'A research problem is one part of the topic that is still unclear and needs a closer look. It often starts with something you notice.',
        [
          { term: 'You notice', text: 'Some of your classmates use their phones until late at night and seem tired the next morning.' },
          { term: 'You wonder', text: 'Is using social media before bedtime linked to sleep quality?' },
        ],
      ],
      ask: 'Where do you find a research problem?',
      note: 'In something you have noticed but cannot explain yet.',
    },
    {
      title: 'Research question',
      said: [
        'From that problem, you develop a specific question. A research question sets out exactly what you want to find out and what kind of data you need.',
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
          { term: 'Answerable with data', text: 'You know what information to collect to answer it.' },
          { term: 'Right for your time and resources', text: 'You can do it with what you have.' },
          { term: 'More than “yes” or “no”', text: 'Ask “how” to find out more.' },
        ],
      ],
      ask: 'Is “Is social media harmful?” a good research question?',
      note: 'Not yet. It does not say what it harms, who it harms or which data would answer it.',
    },
    {
      title: '“Related to” is not the same as “causes”',
      said: [
        [
          { term: 'Related to', text: 'Two things often change together.' },
          { term: 'Causes (causation)', text: 'One thing makes the other change.' },
        ],
        'A survey that asks people only once can show that two things are related. It cannot show which one causes which. That is why the question in part III says “related to” and not “causes”.',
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
    meaning: 'One part of the research topic that is still unclear and needs a closer look.',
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
  { term: 'Population', meaning: 'Who you study', text: 'The group of people or things your research is about.', example: 'Grade 10 students' },
  { term: 'Context', meaning: 'The setting', text: 'The place, time or situation in which the research is carried out.', example: 'during exam week' },
  { term: 'Specific Issue', meaning: 'The exact focus', text: 'The specific problem or relationship you want to find out about.', example: 'social media use before bedtime and sleep quality' },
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
    meaning: 'Does the question make its content, population and scope clear?',
    tip: 'Underline the factor, the outcome, the population and the context in your question. If one is missing or too general, fix that part.',
    levels: {
      1: 'The question only mentions a broad topic. It does not yet say which part of it you want to explore.',
      2: 'The question names the part you want to explore, but one or more things are missing, such as the population, the context or the outcome.',
      3: 'The question clearly names the factor, the outcome and the population, but the scope or the context is not specific enough yet.',
      4: 'The question clearly names the factor, the outcome, the population and the context. The scope is specific enough for readers to know exactly what the study is about.',
    },
  },
  researchability: {
    name: 'Researchability',
    meaning: 'Can you collect enough of the right data to answer the question with what you have now?',
    tip: 'Write down who you will ask, what you will ask and how long it will take. If the plan is too big, choose people who are easier to reach or narrow the scope.',
    levels: {
      1: 'You do not know yet what kind of data to collect, or the question mostly asks for a judgement that data cannot check.',
      2: 'You know what kind of data you need, but reaching the people or collecting the data would take more time, resources or access than you have.',
      3: 'You can collect the data you need with a suitable method, such as a survey, interviews or observation, but there are still some limits on scope or access.',
      4: 'You know who to study, what information to collect and which method to use. The plan is realistic, safe and right for your time and resources.',
    },
  },
  'question-clarity': {
    name: 'Question Clarity',
    meaning: 'Can readers tell exactly what the question wants to find out?',
    tip: 'Ask a friend to read your question and say it back in their own words. Rewrite any part they understood differently.',
    levels: {
      1: 'The purpose of the question is unclear, so readers cannot tell what the research is about.',
      2: 'Readers get the main idea, but the question still uses words that are not clearly defined, such as “good”, “bad” or “everyone”.',
      3: 'The question is fairly clear and readers understand it after one reading, although some of the wording could still be improved.',
      4: 'Readers need only one reading to say exactly what the research is about, with no further explanation.',
    },
  },
};
