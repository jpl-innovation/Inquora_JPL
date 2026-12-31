import type { Item, Kind, LessonContent, Suggestion } from '../lesson-type.ts';
import { claim, months as viMonths, survey as viSurvey } from './lesson.ts';
import type { EvidenceItem } from './lesson.ts';

export { claim, dots } from './lesson.ts';
export type { EvidenceItem } from './lesson.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'How far can evidence go?', concepts: 'From a claim to an argument',
    simulation: 'Claim & Evidence Workspace', 'self-assessment': 'Score your own argument', reflection: 'Look back at your argument', save: 'Save your argument',
  },
  tryIt: 'Does ice cream cause sunburn?',
  lead: 'A claim that sounds good is not always true. This lesson helps you see whether the evidence really supports it.',
  goals: [
    'Tell fact, opinion and claim apart',
    'Choose relevant evidence and know when it is enough',
    'Tell correlation and causation apart',
    'Write an argument with a claim, evidence and reasoning',
  ],
  parts: [
    { term: 'Claim', vi: 'The point you argue', text: 'Students who use social media before bedtime tend to sleep worse.', tone: 'coral' },
    { term: 'Evidence', vi: 'What backs it up', text: 'In one survey, students who used social media before bedtime usually rated their sleep lower.', tone: 'sky' },
    { term: 'Reasoning', vi: 'How the two connect', text: 'The survey asked the right group about the two things in the claim, so it shows a link.', tone: 'yellow' },
  ],
  first: { label: 'Does sleeping longer make you do better at school?', hint: 'Write what you think now and why. You will read it again at the end. You can skip this.', placeholder: 'For example: Yes, because enough sleep keeps me alert.', tips: ['What have you seen that makes you think so?'] },
  opening: {
    title: 'Claim, Evidence, Reasoning',
    lead: 'You have a question, and you have sources. Now it is time to ask: is what I read enough to reach a conclusion?',
    parts: [
      {
        title: 'Three kinds of statement',
        said: [
          [
            { term: 'Fact', text: 'Something that reliable evidence has confirmed.' },
            { term: 'Opinion', text: 'One person’s own view.' },
            { term: 'Claim', text: 'Something you say is true and must defend with evidence.' },
          ],
        ],
        ask: 'What do you ask first about a statement?',
        note: 'Is it a fact, an opinion or a claim?',
      },
      {
        title: 'Three parts of a good argument',
        said: [
          [
            { term: 'Claim', text: 'What you want to argue.' },
            { term: 'Evidence', text: 'The information you use to support your claim.' },
            { term: 'Reasoning', text: 'Why that evidence supports your claim.' },
          ],
        ],
        ask: 'Is evidence enough on its own?',
        note: 'No. A claim needs evidence, and evidence needs an explanation.',
      },
      {
        title: 'Two things evidence must be',
        said: [
          [
            { term: 'Relevant', text: 'It is about the right group of people and the right topic.' },
            { term: 'Sufficient', text: 'One number or one story is often not enough.' },
          ],
        ],
        ask: 'If evidence is relevant, is it enough?',
        note: 'Even relevant evidence may not be enough.',
      },
      {
        title: 'The easiest mistake',
        said: [
          [
            { term: 'Correlation', text: 'Two things change together.' },
            { term: 'Causation', text: 'One thing makes the other change.' },
          ],
          'A correlation alone does not show that one thing causes the other.',
        ],
        ask: 'What if two things go together?',
        note: 'Going together does not mean one causes the other.',
      },
    ],
  },
  concepts: [
    { term: 'Fact, Opinion, Claim', vi: 'three kinds of statement', said: [
      [
        { term: 'Fact', text: 'Information that can be verified through reliable evidence.' },
        { term: 'Opinion', text: 'A personal belief or judgement.' },
        { term: 'Claim', text: 'An assertion that a researcher makes and attempts to support through evidence and reasoning.' },
      ],
      'Three examples:',
      [
        { term: '“Students spend an average of three hours on social media daily”', text: 'A factual statement if supported by reliable data.' },
        { term: '“Social media is harmful”', text: 'An opinion unless clearly defined and supported.' },
        { term: '“Excessive social media use is associated with poorer sleep quality”', text: 'A claim that requires evidence.' },
      ],
    ], ask: 'Is it a fact, an opinion or a claim?', note: 'Fact: verifiable information. Opinion: personal judgement. Claim: an assertion that needs support.' },
    { term: 'Claim', vi: 'the point you argue', said: ['A claim communicates the main point or conclusion that a researcher wants readers to consider. It should be specific and relevant to the research question.', 'A vague statement such as “Social media affects students” provides little direction. A more focused claim identifies the particular relationship being discussed.'], ask: 'What is the central argument being made?', note: 'One specific point, linked to the research question.' },
    { term: 'Evidence', vi: 'what backs it up', said: ['Evidence consists of information used to support a claim. It may include statistical data, research findings, observations, interviews, or documented examples.', 'However, evidence must be relevant to the claim. For example, data about students’ screen time may support a discussion about social media habits, but it does not independently prove that social media causes poor sleep.'], ask: 'What information supports the claim?', note: 'Data, findings, observations, interviews or examples.' },
    { term: 'Reasoning', vi: 'why the evidence fits', said: ['Reasoning explains how and why the evidence supports the claim. Without reasoning, evidence may appear disconnected from the argument.', 'For example, if research shows that students who use social media before bedtime tend to report lower sleep quality, reasoning should explain why this finding is relevant to the relationship being investigated.'], ask: 'How does the evidence support the claim?', note: 'The explanation that joins the evidence to the claim.' },
    { term: 'Relevance', vi: 'how well it matches', said: [
      'Evidence is relevant when it directly relates to the claim being investigated. Check three things:',
      [
        { term: 'Population', text: 'Evidence about adults may not directly represent teenagers, even if the subject is similar.' },
        { term: 'Variables', text: 'Does the data measure what the claim talks about?' },
        { term: 'Context', text: 'Are the place and the situation similar to those in the claim?' },
      ],
    ], ask: 'Does the evidence actually address the claim?', note: 'The right population, variables and context.' },
    { term: 'Sufficiency', vi: 'whether it is enough', said: [
      'Evidence is sufficient when there is enough appropriate support to justify a conclusion. One statistic or one study may not be enough to establish a broad claim.',
      'Consider:',
      [
        { text: 'The amount of evidence.' },
        { text: 'The quality of the research.' },
        { text: 'Whether other findings support or challenge the argument.' },
      ],
    ], ask: 'Is there enough reliable evidence to support the conclusion?', note: 'Check the amount, the quality and other findings.' },
    { term: 'Correlation, Causation', vi: 'a link or a cause', said: [
      [
        { term: 'Correlation', text: 'Two variables change or appear together in some way.' },
        { term: 'Causation', text: 'A change in one variable produces a change in another.' },
      ],
      'A correlation does not automatically prove causation. For example, students who sleep longer may also achieve higher grades. However, this does not prove that longer sleep causes better academic performance.',
      'Other factors may influence both variables:',
      [
        { text: 'Study habits.' },
        { text: 'Stress.' },
        { text: 'Learning environments.' },
      ],
    ], ask: 'How is a correlation different from a cause?', note: 'Correlation does not prove causation.' },
    { term: 'Evidence-based Argument', vi: 'an argument backed by evidence', said: [
      'A strong academic argument connects three elements:',
      [
        { term: 'Claim', text: 'What you argue.' },
        { term: 'Evidence', text: 'What supports your argument.' },
        { term: 'Reasoning', text: 'Why that evidence supports your claim.' },
      ],
      'All three must work together. Evidence without reasoning is difficult to interpret, while a claim without evidence is merely an unsupported assertion.',
    ], ask: 'What makes an evidence-based argument?', note: 'Claim + Evidence + Reasoning' },
  ],
  words: [
    { term: 'Survey', vi: 'asking many people', meaning: 'Asking many people the same set of questions.' },
    { term: 'Average', vi: 'the total, shared out', meaning: 'Add up the values and divide by how many there are. An average can hide big differences between people.' },
    { term: 'Trend', vi: 'the general direction', meaning: 'The way the data goes overall, for example the longer the sleep, the higher the marks.' },
    { term: 'Limitation', vi: 'what is missing', meaning: 'What a study has not done, or has not yet answered.' },
  ],
  rubric: {
    'evidence-relevance': { name: 'Evidence Relevance', meaning: 'Is the evidence relevant', levels: { 1: 'I have not said how the evidence is linked to the claim.', 2: 'The evidence covers the same topic, but it misses either the group the claim is about or the point the claim makes.', 3: 'The evidence is about the right group and the point of the claim.', 4: 'The evidence fits, and I can explain why I left the other evidence out.' } },
    sufficiency: { name: 'Sufficiency', meaning: 'Is the evidence enough', levels: { 1: 'I rely on one example or one story.', 2: 'I have data, but my conclusion goes beyond what the data shows.', 3: 'My conclusion fits the data I have.', 4: 'My conclusion fits the data, and I say what else is needed to be more certain.' } },
    'logical-reasoning': { name: 'Logical Reasoning', meaning: 'Is the reasoning sound', levels: { 1: 'I repeat the claim instead of explaining it.', 2: 'I give a reason, but I mistake correlation for causation.', 3: 'I explain how the evidence supports the claim without assuming that one thing causes the other.', 4: 'I connect them, and name another factor that may affect the result.' } },
  },
  reflection: { label: 'Next time you hear a claim, what will you ask first?', hint: 'Write a question you will really use when reading the news or scrolling online.' },
};

export const statementKinds: Kind[] = [
  { id: 'fact', name: 'Fact', vi: 'can be checked', meaning: 'Confirmed by reliable evidence.' },
  { id: 'opinion', name: 'Opinion', vi: 'a personal view', meaning: 'One person’s own judgement.' },
  { id: 'claim', name: 'Claim', vi: 'the point you argue', meaning: 'Needs evidence to defend it.' },
];
export const statements: Item[] = [
  { id: 'count', text: 'Of the 120 students asked, 28 sleep less than 6 hours a night.', answer: 'fact', why: 'You can open the survey table and check it.' },
  { id: 'best', text: 'Going to bed early is the best habit a student can have.', answer: 'opinion', why: '“Best” is a personal judgement. Data alone cannot tell you which habit is best.' },
  { id: 'main', text: claim.en, answer: 'claim', why: 'This needs evidence to defend it. You will work with it just below.' },
  { id: 'phone', text: 'Using a phone before bedtime goes together with sleeping less.', answer: 'claim', why: 'It may be true, but you need data to defend it.' },
];

/** Hours of sleep and marks of a made-up survey of 120 students. The chart draws one dot for some of them. */
const hours = ['Under 6 hours', '6 to 7 hours', '7 to 8 hours', 'Over 8 hours'];
export const survey = viSurvey.map((row, i) => ({ ...row, hours: hours[i]!, mark: row.mark.replace(',', '.') }));

export const trays: Kind[] = [
  { id: 'support', name: 'Supports', vi: 'the claim', meaning: 'Shows the claim may be true.' },
  { id: 'careful', name: 'Be careful', vi: 'with the claim', meaning: 'Shows there may be other reasons.' },
  { id: 'off', name: 'Not relevant', vi: 'leave it out', meaning: 'The wrong group, or a different topic.' },
];
export const evidence: EvidenceItem[] = [
  { id: 'table', short: 'Marks table', show: 'table', text: 'Table: hours of sleep and average marks of 120 students.', answer: 'support', why: 'The right group and the two things in the claim. The groups that sleep longer have higher average marks.' },
  { id: 'chart', short: 'Chart', show: 'chart', text: 'Chart: 24 of the students surveyed, one dot each.', answer: 'support', why: 'The dots generally rise from left to right, so students who slept longer tended to get higher marks. However, many dots are spread out, so the pattern does not hold for everyone.' },
  { id: 'factors', short: 'Other factors', text: 'Extract: “In this survey, students who slept longer also had fewer evening classes and less stress.”', answer: 'careful', why: 'Students who feel less stressed may both sleep longer and get higher marks.' },
  { id: 'adults', short: 'Working adults', text: 'A survey of 900 working adults: those who slept enough felt they worked better.', answer: 'off', why: 'Working adults are not students, and work performance is not school results.' },
  { id: 'phones', short: 'Phone hours', text: 'Students in the survey use their phones for 3 hours a day on average.', answer: 'off', why: 'This number is about phones. The claim is about sleep and school results.' },
];

export const verdicts: Kind[] = [
  { id: 'enough', name: 'Enough', vi: 'conclusion fits the evidence', meaning: 'The evidence supports exactly what the conclusion says.' },
  { id: 'short', name: 'Not enough', vi: 'conclusion goes too far', meaning: 'The conclusion says more than the evidence does.' },
];
export const reasonings: Item[] = [
  { id: 'one', text: 'My friend sleeps 9 hours and got a 9. So sleeping a lot gives high marks.', answer: 'short', why: 'It is only one person. One example cannot speak for all students.' },
  { id: 'link', text: 'Of 120 students, the groups that sleep longer have higher average marks. So in this group, hours of sleep and marks are linked.', answer: 'enough', why: 'The conclusion only talks about the group surveyed, and only says “linked”.' },
  { id: 'cause', text: 'Of 120 students, the groups that sleep longer have higher average marks. So one more hour of sleep will raise marks.', answer: 'short', why: 'The same evidence, but this sentence is about a cause. Correlation is not causation.' },
];

/** The quiz of the reading: two things that rise together, and the third one behind them. */
const monthNames = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
export const months = viMonths.map((month, i) => ({ ...month, name: monthNames[i]! }));
export const guesses: Kind[] = [
  { id: 'ice', name: 'Ice cream causes sunburn', vi: '', meaning: 'Not quite. Two numbers rising together do not show that ice cream is the cause. Sunlight burns skin.' },
  { id: 'burn', name: 'Sunburn makes people eat ice cream', vi: '', meaning: 'Not quite. These numbers do not tell us whether sunburnt people went on to eat more ice cream.' },
  { id: 'third', name: 'A third factor affects both', vi: '', meaning: 'That’s right. In hot, sunny months, people eat more ice cream and also burn more easily.' },
];
/** For the three boxes of the workspace, with the numbers of its own table. shortcut: written by INQUORA, the team replaces it with its own. */
export const suggested: Suggestion = {
  parts: [
    { term: 'Claim', text: 'Of the 120 students asked, those who sleep longer usually have higher average marks.' },
    { term: 'Evidence', text: 'The group sleeping over 8 hours has an average mark of 7.7. The group sleeping under 6 hours has an average mark of 6.4.' },
    { term: 'Reasoning', text: 'Marks rise steadily across all four sleep groups, so the two go together. But one survey does not tell us whether sleeping longer raises marks: a student with less stress may both sleep longer and study well.' },
  ],
  why: ['The claim only talks about the 120 students asked, not all students.', 'The evidence compares two groups and says which number belongs to which.', 'The reasoning explains what the data shows and what we still can’t tell from it.'],
};
export const worked = [
  { term: 'Claim', text: 'Students who sleep longer usually get better school results.' },
  { term: 'Evidence', text: 'A set of data shows that students with longer average sleep also usually have higher marks.' },
  { term: 'Reasoning', text: 'This trend suggests a link between hours of sleep and school results. But other factors may affect both.' },
  { term: 'Limitation', text: 'The data shows correlation, not necessarily causation.' },
  { term: 'Conclusion', text: 'The evidence supports a link between the two. To say that sleeping longer raises marks, more research is needed.' },
];
