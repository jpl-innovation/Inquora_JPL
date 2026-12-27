import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';
import { credibility as viCredibility, sourceTypes as viSourceTypes, type Credibility } from './lesson.ts';

export type { Credibility } from './lesson.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'tell apart three groups of sources: academic, institutional and general',
  'notice what makes a source reliable',
  'use the CRAAP Test to compare two sources and choose one',
];

export const video = {
  recorded: null as string | null, // the address of the video once it exists
  transcript: [
    'Hi. You have a research question. Now you need sources: materials that give you information and numbers.',
    'There are three groups of sources. Academic sources are research articles and specialised books. Institutional sources are reports and figures from organisations. General sources are news and websites.',
    'No group is always right, and no group is useless. A news article helps you understand the background, but it is often not enough as evidence.',
    'So how do you choose? Work like a detective: don’t judge by looks, look for clues. Who wrote it? When? Where is the evidence? Why was it written?',
    'The CRAAP Test puts those clues into five letters: Currency, Relevance, Authority, Accuracy and Purpose.',
    'The CRAAP Test is not a formula that works out right or wrong. It helps you explain why you choose one source and are careful with another.',
    'In the Simulation step, you will check two sources, score each criterion, then choose one source for the research question.',
  ],
  keyPoints: [
    'Each group of sources is good for a different job.',
    'Looking nice does not mean it is reliable.',
    'Look for clues first, score later.',
  ],
};

const typeWords: Record<(typeof viSourceTypes)[number]['term'], { vi: string; items: string[]; use: string }> = {
  'Academic Sources': { vi: 'from researchers', items: ['Research articles', 'Academic journals', 'Specialised books'], use: 'Find theories and published research results.' },
  'Institutional Sources': { vi: 'from organisations', items: ['Reports from organisations', 'Statistics', 'Materials from research institutes'], use: 'Find numbers and background on a large scale.' },
  'General Sources': { vi: 'for everyone', items: ['News', 'Websites', 'Articles for general readers'], use: 'Learn the background, events and many points of view.' },
};
export const sourceTypes = viSourceTypes.map((type) => ({ ...type, ...typeWords[type.term] }));

/** The four things that make a source credible. The case study opens them one at a time, on two pages at once. */
const credibilityWords: Record<Credibility, { vi: string; ask: string; shiny: string; plain: string }> = {
  author: { vi: 'who wrote it', ask: 'Who wrote it? Do they know the subject?', shiny: 'No name is given. It only says “Our team”.', plain: 'Ms Đỗ Lan Chi, Biology teacher. Has a school email address.' },
  evidence: { vi: 'the proof it gives', ask: 'Are there numbers and references?', shiny: '“Scientists have proven it.” It does not say which scientists.', plain: 'A results table from asking 86 students, with a copy of the survey form.' },
  publication: { vi: 'who put it out', ask: 'Who published it? Are they trusted?', shiny: 'The website of a shop that sells night lights.', plain: 'A high school’s collection of research papers.' },
  bias: { vi: 'leaning to one side', ask: 'Does the writer gain anything?', shiny: 'There is a “Buy now” button at the end.', plain: 'States its weak point: it only asked students at one school.' },
};
export const credibility = viCredibility.map((item) => ({ ...item, ...credibilityWords[item.id] }));

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Peer review', vi: 'checked by other experts', meaning: 'People in the same field read and check a paper before it is published.' },
  { term: 'Sample', vi: 'the people you ask', meaning: 'The group of people actually asked, out of everyone you want to talk about.' },
  { term: 'Statistics', vi: 'numbers about many people', meaning: 'Numbers collected and calculated from many people.' },
  { term: 'Bias', vi: 'leaning to one side', meaning: 'Favouring one side, because of a benefit or because you already believe it.' },
];

export const rubric: Rubric<SourceCriterion> = {
  inspection: {
    name: 'Source Inspection',
    meaning: 'Checking each source closely',
    levels: {
      1: 'I scored by feeling or by how the source looks.',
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
      4: 'I can say why, what this source still lacks, and how I will fill that gap.',
    },
  },
};
