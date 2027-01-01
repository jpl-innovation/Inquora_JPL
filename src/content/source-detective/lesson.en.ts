import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';
import { credibility as viCredibility, type Credibility } from './lesson.ts';

export type { Credibility } from './lesson.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'Tell apart three common groups of sources: academic, institutional and general',
  'Recognise what affects how reliable a source is',
  'Use the CRAAP Test to judge and compare two sources, then choose the one that fits your research question',
];

/** The four things that make a source credible. The reading shows them on two pages side by side. */
const credibilityWords: Record<Credibility, { vi: string; ask: string; shiny: string; plain: string }> = {
  author: { vi: 'who wrote it', ask: 'Who wrote it? Do they know the subject?', shiny: 'No name is given. It only says “Our team”.', plain: 'Ms Đỗ Lan Chi, Biology teacher. Has a school email address.' },
  evidence: { vi: 'what supports the claim', ask: 'Are there numbers and references?', shiny: '“Scientists have proven it.” It does not say which scientists, and gives no study or data that you can check.', plain: 'Survey results from 86 students, with the date of the survey and a copy of the questionnaire.' },
  publication: { vi: 'who put it out', ask: 'Who published it? Are they trusted?', shiny: 'The website of a shop that sells night lights.', plain: 'A high school’s collection of research papers.' },
  bias: { vi: 'leaning to one side', ask: 'Does the writer gain anything?', shiny: 'There is a “Buy now” button at the end. The site is there to sell, so it may gain from persuading you to buy a lamp.', plain: 'It is not selling anything. It states the limit of the survey: the data comes from students at one school only, so it cannot represent all high school students.' },
};
export const credibility = viCredibility.map((item) => ({ ...item, ...credibilityWords[item.id] }));

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Peer review', vi: 'checked by other experts', meaning: 'People in the same field read and check a paper before it is published.' },
  { term: 'Sample', vi: 'the people you ask', meaning: 'The people who took part in your survey, drawn from the larger group you want to study.' },
  { term: 'Statistics', vi: 'numbers that summarise data', meaning: 'Numbers that summarise data, such as the percentage of students who get enough sleep.' },
  { term: 'Bias', vi: 'leaning to one side', meaning: 'Favouring one side because you have something to gain or because it fits what you already believe.' },
];

export const rubric: Rubric<SourceCriterion> = {
  inspection: {
    name: 'Source Inspection',
    meaning: 'Checking each source closely',
    levels: {
      1: 'I gave the source a score based on my first impression or how it looked.',
      2: 'I looked at a few clues, but skipped some criteria.',
      3: 'I checked all five criteria for both sources.',
      4: 'I checked all five criteria, and also saw the weak points of the source I chose.',
    },
  },
  'use-of-evidence': {
    name: 'Use of Evidence',
    meaning: 'Explaining with details',
    levels: {
      1: 'The explanation only says “reliable” or “not reliable”.',
      2: 'The explanation names a criterion, but does not point to any detail in the source.',
      3: 'The explanation uses one real detail from each source.',
      4: 'The explanation uses details from each source and says why they matter.',
    },
  },
  'justified-choice': {
    name: 'Justified Choice',
    meaning: 'A choice with reasons',
    levels: {
      1: 'I chose a source but cannot say why yet.',
      2: 'I have a reason, but have not linked it to the research question.',
      3: 'I can say why this source suits the research question better.',
      4: 'I can explain why I chose this source, what information is missing and how I will find it.',
    },
  },
};
