import type { check as viCheck, parts as viParts, paper as viPaper, terms as viTerms } from './paper.ts';

export const paper: typeof viPaper = {
  title: 'Social Media Use and Adolescents’ Sleep: A Longitudinal Study on the Protective Role of Parental Rules Regarding Internet Use before Sleep',
  authors: 'Regina J.J.M. van den Eijnden, Suzanne M. Geurts, Tom F.M. ter Bogt, Vincent G. van der Rijst, Ina M. Koning',
  journal: 'International Journal of Environmental Research and Public Health, 18(3), 1346',
  year: '2021',
  link: 'https://doi.org/10.3390/ijerph18031346',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  file: '/ijerph-18-01346-v3.pdf',
  credit: 'A short version for learning, rewritten by INQUORA from the original paper. The original is longer, © 2021 the authors, and is shared under CC BY 4.0.',
};

export const parts: typeof viParts = {
  background: {
    name: 'Background',
    vi: 'Why it was done',
    page: 1,
    text: [
      'Many earlier studies linked frequent social media use to poor sleep. Almost all surveyed students only once, so those studies could not tell which came first.',
      'The authors made a distinction between [[how often|frequency]] teenagers use social media and [[problematic use|problematic]], which means losing control over social media use to the point where it disrupts daily life.',
      'They also asked whether parents’ rules about the Internet and phones before sleep make any difference.',
    ],
  },
  question: {
    name: 'Research question',
    vi: 'What it asks',
    page: 3,
    text: ['How are the frequency of social media use and problematic use related to teenagers’ bedtime and to how well they feel they sleep? Do parents’ rules about the Internet and phones before sleep change that relationship?'],
  },
  method: {
    name: 'Methods',
    vi: 'How it was done',
    page: 4,
    text: ['The study began with 2,708 students at six schools. After one school withdrew, 2,030 students remained, of whom 608 did not complete the second survey. After excluding unusable data, the researchers analysed responses from 2,021 students.'],
    rows: [
      ['Design', '[[Longitudinal|longitudinal]], asked twice, one year apart'],
      ['Participants', 'Data from 2,021 teenagers'],
      ['Age', '11 to 17, 13.86 on average'],
      ['Place', 'Secondary schools in the Netherlands'],
      ['Time', 'February 2017 (T1) and February 2018 (T2)'],
      ['Tool', 'A questionnaire on a computer, [[answered by the students themselves|self-report]] during school hours'],
    ],
  },
  findings: {
    name: 'Key findings',
    vi: 'What it found',
    page: 6,
    text: [],
    findings: [
      { id: 'bedtime', title: 'How often, and bedtime', text: 'Students who reported using social media more often in the first survey tended to go to bed later one year on.', numbers: '[[β|beta]] = 0.14, [[p|p-value]] < 0.001', source: 'Results 3.3, Table 2', page: 6 },
      { id: 'quality', title: 'How often, and sleep quality', text: 'How often students reported using social media in the first survey did not predict how they rated their sleep a year later.', numbers: '[[β|beta]] = −0.04, not [[statistically significant|significant]]', source: 'Results 3.3, Table 2', page: 6 },
      { id: 'problematic', title: 'Problematic use, and bedtime', text: 'On its own, problematic use also predicted a later bedtime (β = 0.07, p < 0.01). When the researchers considered both factors together, only frequency remained statistically significant.', numbers: 'Combined model: frequency β = 0.13, problematic use β = 0.04 (not statistically significant)', source: 'Results 3.3, Table 2', page: 7 },
      { id: 'rules', title: 'Parents’ rules', text: 'Among students who used social media less than average, those who were rarely or never allowed to go online just before sleep, or to take a phone to bed, tended to go to bed earlier or report better sleep. Among students who used it a lot, the researchers did not find this link.', numbers: '4 of 8 tests were statistically significant, or close to it', source: 'Results 3.4', page: 7 },
    ],
  },
  limits: {
    name: 'Limitations',
    vi: 'What it cannot tell',
    page: 9,
    text: [
      'Students reported their own social media use and sleep. The researchers did not measure either with a device.',
      'Compared with students who stayed in the study, those who dropped out tended to be older, use social media more and go to bed later.',
      'Some of the results about parents’ rules were only close to statistically significant.',
      'The study did not ask about health, including mental health, or about caffeine or nicotine use, all of which can affect sleep.',
    ],
  },
};

export const check: typeof viCheck = {
  title: 'Check a number yourself',
  text: 'The short version says β = 0.14 for bedtime. Where is that number in the original paper?',
  steps: [
    'Open page 6 and find Table 2.',
    'In the part called “Frequency of Social Media Use”, look at the last row, “Frequency social media use T1”. In the β column under “Bedtime T2”, you will see 0.14 with two stars.',
    'Read the note under the table, on page 7: two stars mean p < 0.001.',
  ],
  why: 'In the last part of the table, the same row says 0.13. That is because the last model looks at two things at once: how often students use social media, and problematic use.',
};

export const terms: typeof viTerms = {
  longitudinal: { term: 'Longitudinal study', vi: '', meaning: 'a study that follows the same people over time, to see what changes over time' },
  'cross-sectional': { term: 'Cross-sectional study', vi: '', meaning: 'a study that collects data at one point in time, like taking one photo' },
  frequency: { term: 'Frequency of social media use', vi: '', meaning: 'how many times you post, message or look at social media' },
  problematic: { term: 'Problematic social media use', vi: '', meaning: 'finding it hard to stop, so that school, friends or sleep suffer' },
  'self-report': { term: 'Self-report', vi: '', meaning: 'people give information about themselves and may remember things incorrectly or leave details out' },
  sample: { term: 'Sample', vi: '', meaning: 'the people who actually took part in the study, not everyone' },
  population: { term: 'Population', vi: '', meaning: 'the whole group the study wants to say something about' },
  dropout: { term: 'Dropout', vi: '', meaning: 'people who began but did not take part to the end' },
  predict: { term: 'Predict', vi: '', meaning: 'using information from an earlier measurement to estimate a later result. A prediction alone cannot show that one thing caused another' },
  beta: { term: 'β (beta)', vi: '', meaning: 'in this paper, a number for how strongly one factor predicts the result, and in which direction, once the other factors are taken into account. Near 0 is very weak; above 0 means the higher the factor, the higher the predicted result' },
  'p-value': { term: 'p-value', vi: '', meaning: 'the probability of getting a result at least as extreme as the one observed if there were no relationship. A smaller p-value means the result is harder to explain under that assumption' },
  significant: { term: 'Statistically significant', vi: '', meaning: 'the p-value is below the threshold the researchers set, so a result like this would be unusual if there were no real relationship. The relationship can still be small or have little practical importance' },
  association: { term: 'Association', vi: '', meaning: 'two variables are related. That alone cannot tell us whether either one causes the other' },
  causation: { term: 'Causation', vi: '', meaning: 'one thing makes the other happen' },
  overclaim: { term: 'Overclaim', vi: '', meaning: 'a conclusion that goes further than the evidence allows' },
  variable: { term: 'Variable', vi: '', meaning: 'something that differs between people and can be measured, such as hours of sleep' },
  gap: { term: 'Research gap', vi: '', meaning: 'what earlier studies have not answered, or not answered well enough' },
  mean: { term: 'Mean', vi: '', meaning: 'the average: add all the values and divide by the number of values' },
  sd: { term: 'Standard deviation', vi: '', meaning: 'whether the numbers lie close to the average or far from it. The larger it is, the more people differ' },
  convenience: { term: 'Convenience sampling', vi: '', meaning: 'choosing the people who are easiest to reach, such as students at your school' },
  random: { term: 'Random sampling', vi: '', meaning: 'choosing people by chance, not by preference. In a simple draw, everyone on the list has the same chance of being chosen' },
  consent: { term: 'Informed consent', vi: '', meaning: 'people understand what the study does and agree for themselves. Under 18, a parent usually has to agree too' },
  control: { term: 'Control variable', vi: '', meaning: 'another factor that may affect the result, so researchers keep it constant, or measure it and account for it in the analysis' },
  review: { term: 'Review', vi: '', meaning: 'an article that gathers and compares existing studies, instead of collecting new data itself' },
  moderate: { term: 'Moderate', vi: '', meaning: 'to change the strength or direction of the relationship between two things' },
};
