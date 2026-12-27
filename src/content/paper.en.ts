import type { parts as viParts, paper as viPaper, terms as viTerms } from './paper.ts';

export const paper: typeof viPaper = {
  title: 'Social Media Use and Adolescents’ Sleep: A Longitudinal Study on the Protective Role of Parental Rules Regarding Internet Use before Sleep',
  authors: 'Regina J.J.M. van den Eijnden, Suzanne M. Geurts, Tom F.M. ter Bogt, Vincent G. van der Rijst, Ina M. Koning',
  journal: 'International Journal of Environmental Research and Public Health, 18(3), 1346',
  year: '2021',
  link: 'https://doi.org/10.3390/ijerph18031346',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  credit: 'A short version for learning, rewritten by INQUORA from the original paper. The original is longer and is shared under CC BY 4.0.',
};

export const parts: typeof viParts = {
  background: {
    name: 'Background',
    vi: 'Why it was done',
    text: [
      'Many earlier studies found that using social media a lot goes together with poor sleep. But almost all of them asked only once, so nobody knew which came first.',
      'The authors kept two things apart: [[how often|frequency]] teenagers use social media, and [[problematic use|problematic]], which means losing control so that daily life suffers.',
      'They also asked whether parents’ rules about the Internet and phones before sleep make any difference.',
    ],
  },
  question: {
    name: 'Research question',
    vi: 'What it asks',
    text: ['How are the frequency of social media use and problematic use related to teenagers’ bedtime and to how well they feel they sleep? Do parents’ rules about the Internet and phones before sleep change that relationship?'],
  },
  method: {
    name: 'Methods',
    vi: 'How it was done',
    text: ['The study began with 2,708 students in six schools. One school withdrew and some answers could not be used, so 2,021 students were analysed. Of the 2,030 left after that school withdrew, 608 did not answer the second time.'],
    rows: [
      ['Design', '[[Longitudinal|longitudinal]], asked twice, one year apart'],
      ['Participants', '2,021 teenagers were analysed'],
      ['Age', '11 to 17, 13.86 on average'],
      ['Place', 'Secondary schools in the Netherlands'],
      ['Time', 'February 2017 (T1) and February 2018 (T2)'],
      ['Tool', 'A questionnaire on a computer, [[answered by the students themselves|self-report]] during school hours'],
    ],
  },
  findings: {
    name: 'Key findings',
    vi: 'What it found',
    text: [],
    findings: [
      { id: 'bedtime', title: 'How often, and bedtime', text: 'Students who used social media more often the first time tended to go to sleep later one year on.', numbers: '[[β|beta]] = 0.14, [[p|p-value]] < 0.001', source: 'Results 3.3, Table 2' },
      { id: 'quality', title: 'How often, and sleep quality', text: 'How often students used social media the first time did not predict how well they felt they slept one year on.', numbers: '[[β|beta]] = −0.04, not [[statistically significant|significant]]', source: 'Results 3.3, Table 2' },
      { id: 'problematic', title: 'Problematic use, and bedtime', text: 'On its own, problematic use also predicted a later bedtime (β = 0.07, p < 0.01). Looked at together with frequency, only frequency was still statistically significant.', numbers: 'Combined model: frequency β = 0.13, problematic use β = 0.04 (not statistically significant)', source: 'Results 3.3, Table 2' },
      { id: 'rules', title: 'Parents’ rules', text: 'Strict rules before sleep went together with an earlier bedtime and better sleep, but only for students who used social media little. For students who used it a lot, the rules made no difference.', numbers: '4 of 8 tests were statistically significant, or close to it', source: 'Results 3.4' },
    ],
  },
  limits: {
    name: 'Limitations',
    vi: 'What it cannot tell',
    text: [
      'The students described themselves. Nothing was measured with a device.',
      'Students who dropped out were different from those who stayed: older, on social media more, and going to sleep later.',
      'Some of the results about parents’ rules were only close to statistically significant.',
      'The study did not ask about (mental) health, caffeine or nicotine, which also affect sleep.',
    ],
  },
};

export const terms: typeof viTerms = {
  longitudinal: { term: 'Longitudinal study', meaning: 'a study that asks the same people more than once, to see what changes over time' },
  'cross-sectional': { term: 'Cross-sectional study', meaning: 'a study that asks only once, like taking one photo' },
  frequency: { term: 'Frequency of social media use', meaning: 'how many times you post, message or look at social media' },
  problematic: { term: 'Problematic social media use', meaning: 'finding it hard to stop, so that school, friends or sleep suffer' },
  'self-report': { term: 'Self-report', meaning: 'people describe themselves, so they may remember wrongly or not say everything' },
  sample: { term: 'Sample', meaning: 'the people who were really asked, not everybody' },
  population: { term: 'Population', meaning: 'the whole group the study wants to say something about' },
  dropout: { term: 'Dropout', meaning: 'people who began but did not take part to the end' },
  predict: { term: 'Predict', meaning: 'knowing this the first time lets you partly guess that the next time. Predicting is not causing' },
  beta: { term: 'β (beta)', meaning: 'a number for how strongly two things go together, and in which direction. Near 0 is very weak, above 0 means they rise together' },
  'p-value': { term: 'p-value', meaning: 'if there were really no relationship, how likely a result like this would be. The smaller it is, the harder it is to blame luck' },
  significant: { term: 'Statistically significant', meaning: 'unlikely to be just luck. It does not mean large or important' },
  association: { term: 'Association', meaning: 'two things change together. We do not know yet which one leads to the other' },
  causation: { term: 'Causation', meaning: 'one thing makes the other happen' },
  overclaim: { term: 'Overclaim', meaning: 'a conclusion that goes further than the evidence allows' },
  variable: { term: 'Variable', meaning: 'something that differs between people and can be measured, such as hours of sleep' },
  gap: { term: 'Research gap', meaning: 'what earlier studies have not answered, or not answered well enough' },
  mean: { term: 'Mean', meaning: 'the average: add everything up and divide by the number of people' },
  sd: { term: 'Standard deviation', meaning: 'whether the numbers lie close to the average or far from it. The larger it is, the more people differ' },
  convenience: { term: 'Convenience sampling', meaning: 'choosing the people who are easiest to reach, such as students at your school' },
  random: { term: 'Random sampling', meaning: 'drawing names, so that everyone in the group has the same chance of being chosen' },
  consent: { term: 'Informed consent', meaning: 'people understand what the study does and agree for themselves. Under 18, a parent usually has to agree too' },
  control: { term: 'Control variable', meaning: 'something else that may affect the result, so it is written down and taken into account' },
  review: { term: 'Review', meaning: 'an article that gathers and compares studies that already exist, instead of asking people itself' },
  moderate: { term: 'Moderate', meaning: 'to make the relationship between two things stronger or weaker' },
};
