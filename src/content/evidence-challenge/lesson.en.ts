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
  lead: 'A claim that sounds right has not always been proven by evidence. This lesson helps you judge whether evidence is relevant, and how far it can support a claim.',
  goals: [
    'Tell fact, opinion and claim apart in an argument',
    'Choose suitable evidence and judge whether it is enough to support a claim',
    'Tell correlation and causation apart, and avoid naming a cause when there is not enough evidence',
    'Build an argument with the Claim, Evidence, Reasoning (CER) model, and explain clearly how the evidence supports the claim',
  ],
  parts: [
    { term: 'Claim', vi: 'The point you argue', text: 'Students who use social media before bedtime tend to rate their sleep quality lower.', tone: 'coral' },
    { term: 'Evidence', vi: 'What backs it up', text: 'A survey (a made-up example) found that students who used social media before bedtime rated their sleep quality lower than those who did not.', tone: 'sky' },
    { term: 'Reasoning', vi: 'Explaining the link', text: 'The survey looked at the two factors in the claim, in the right group of students, so the result is directly relevant. However, it only shows that the two are related. It does not prove that social media is what lowers sleep quality.', tone: 'yellow' },
  ],
  first: { label: 'Does sleeping longer make you do better at school?', hint: 'Write your first thoughts and what makes you think so. At the end of the lesson, you will come back to see how your understanding has changed. You can skip this.', placeholder: 'For example: Yes, because enough sleep keeps me alert.', tips: ['What have you seen that makes you think so?'] },
  opening: {
    title: 'Claim, Evidence, Reasoning',
    lead: 'You have a research question and you have found sources. But is that evidence enough to defend your conclusion?',
    parts: [
      {
        title: 'Three kinds of statement',
        said: [
          [
            { term: 'Fact', text: 'Information that can be checked and verified with evidence.' },
            { term: 'Opinion', text: 'One person’s own view.' },
            { term: 'Claim', text: 'A statement or conclusion that you make and must defend with evidence and reasoning.' },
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
            { term: 'Relevant', text: 'It is about the right group of people, the right variables and the right topic.' },
            { term: 'Sufficient', text: 'A single number or a single example is usually not enough to defend a broad conclusion.' },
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
        { term: 'Fact', text: 'Information that can be checked and verified with evidence.' },
        { term: 'Opinion', text: 'A personal belief or judgement.' },
        { term: 'Claim', text: 'A statement or conclusion that a researcher makes and must defend with evidence and reasoning.' },
      ],
      'Three examples:',
      [
        { term: '“Students spend an average of three hours on social media daily”', text: 'A fact if reliable data supports it.' },
        { term: '“Scrolling through social media before bed is a waste of time”', text: 'An opinion, because “a waste of time” is a personal judgement.' },
        { term: '“Social media lowers the quality of students’ sleep”', text: 'A claim, because it is a statement that has to be tested with evidence.' },
      ],
    ], ask: 'What kind of statement is “Evening classes make students sleep less”?', note: 'A claim. It states something that can only be defended with evidence.' },
    { term: 'Claim', vi: 'the point you argue', said: [
      'A claim states the main point or conclusion that you want readers to consider. It should be specific and relevant to the research question.',
      'Compare two sentences:',
      [
        { term: 'Still vague', text: '“Social media affects students.” It does not say what it affects, or which students.' },
        { term: 'More specific', text: '“Social media use before bedtime is related to lower sleep quality among high school students.”' },
      ],
    ], ask: 'How would you improve “Phones are not good for students”?', note: 'Say when the phone is used, what it is related to, and for which students.' },
    { term: 'Evidence', vi: 'what backs it up', said: [
      'Evidence is information used to support a claim. It may include statistics, research findings, observations, interviews or documented examples.',
      'Evidence must be about exactly what the claim says. For example, these two measures sound alike but are not the same:',
      [
        { term: 'Screen time', text: 'Includes online classes, films and games.' },
        { term: 'Time on social media', text: 'Is only one part of it.' },
      ],
    ], ask: 'Your claim is about social media. Can you use total screen time as evidence?', note: 'No. Screen time includes many other activities. You need separate data on time spent on social media.' },
    { term: 'Reasoning', vi: 'explaining the link', said: [
      'Reasoning explains how and why the evidence supports the claim. Without it, readers may not see what the evidence has to do with the claim.',
      'For example, a study shows that students who use social media before bedtime tend to have lower sleep quality. The reasoning should make two things clear:',
      [
        { term: 'Why this result supports the claim', text: 'It shows a link between exactly the two factors being studied.' },
        { term: 'What you cannot conclude yet', text: 'The result does not tell you whether one factor causes the other.' },
      ],
    ], ask: 'You already have data. Why do you still need to explain it?', note: 'So that readers see how the data supports the claim, and what it does not prove.' },
    { term: 'Relevance', vi: 'how well it matches', said: [
      'Evidence is relevant when it is directly about the claim. Check three things:',
      [
        { term: 'Population', text: 'Evidence about adults may not be true for teenagers, even if the topic is the same.' },
        { term: 'Variables', text: 'Does the data measure what the claim talks about?' },
        { term: 'Context', text: 'Are the place and the situation similar to those in the claim? For example, a study at one school may not represent students across the country.' },
      ],
    ], ask: 'Your claim is about high school students. Does a survey of university students fit?', note: 'No, because it is a different group. Look for a survey of high school students.' },
    { term: 'Sufficiency', vi: 'whether it is enough', said: [
      'Evidence is sufficient when there is enough suitable information to reach the conclusion. One number or one study may not be enough to defend a broad claim.',
      'Consider:',
      [
        { text: 'The amount of evidence.' },
        { text: 'The quality of the research.' },
        { text: 'Whether different studies give consistent results.' },
        { text: 'Whether there is any evidence that points the other way.' },
      ],
      'Relevant and sufficient are two different things. Compare two surveys for a claim about high school students across the country:',
      [
        { term: 'Relevant but not enough', text: 'A survey of 30 students in one Grade 10 class. The right group, but too few to speak for students across the country.' },
        { term: 'Large but not relevant', text: 'A survey of 5,000 working adults. A very large number, but they are not high school students.' },
      ],
    ], ask: 'You ask 30 classmates. Can you draw a conclusion about all high school students?', note: 'No. The evidence is relevant but not enough. Only describe the 30 classmates who answered.' },
    { term: 'Correlation, Causation', vi: 'a link or a cause', said: [
      [
        { term: 'Correlation', text: 'Two variables tend to change together.' },
        { term: 'Causation', text: 'A change in one variable produces a change in another.' },
      ],
      'When you compare two variables, you may see one of three things:',
      [
        { term: 'Positive correlation', text: 'The two variables tend to rise together or fall together.' },
        { term: 'Negative correlation', text: 'When one variable rises, the other tends to fall.' },
        { term: 'No correlation', text: 'When one variable changes, the other shows no clear tendency to rise or fall.' },
      ],
      'A correlation does not prove causation. For example, students who use social media a lot before bedtime may sleep worse. But other factors could affect both:',
      [
        { text: 'Stress.' },
        { text: 'Class schedules.' },
        { text: 'Family routines.' },
      ],
    ], ask: 'Students who sleep longer have higher marks. Is longer sleep the cause?', note: 'You cannot tell yet. The two are related, but stress or study habits could also affect both.' },
    { term: 'Evidence-based Argument', vi: 'an argument backed by evidence', said: [
      'A strong academic argument connects three parts: claim, evidence and reasoning. Here is a complete example with made-up data:',
      [
        { term: 'Claim', text: 'At the school surveyed, students who use social media before bedtime tend to rate their sleep quality lower.' },
        { term: 'Evidence', text: 'Of 200 students at the school, those who use social media before bedtime rated their sleep 5.8 out of 10 on average. Those who do not rated it 7.1.' },
        { term: 'Reasoning', text: 'The survey asked the right students about the two factors in the claim, so this difference shows a link. It does not prove that social media causes poor sleep, because stress could also affect both.' },
      ],
      'All three parts must work together. Without an explanation, readers cannot easily see how the evidence relates to the claim. Without evidence, a claim is only an unsupported statement.',
    ], ask: 'In this example, why does the claim only talk about “the school surveyed”?', note: 'Because the evidence comes only from that school. A claim should not be broader than its evidence.' },
  ],
  words: [
    { term: 'Survey', vi: 'asking many people', meaning: 'Asking many people the same set of questions.' },
    { term: 'Average', vi: 'the total, shared out', meaning: 'Add up the values and divide by how many there are. An average can hide big differences between people.' },
    { term: 'Trend', vi: 'the general direction', meaning: 'The way the data goes overall, for example the longer the sleep, the higher the marks.' },
    { term: 'Limitation', vi: 'what is missing', meaning: 'What a study has not done, or has not yet answered.' },
  ],
  rubric: {
    'evidence-relevance': { name: 'Evidence Relevance', meaning: 'Is the evidence relevant', tip: 'Compare each piece of evidence with your claim: is it the right group, the right variables and the right context? Leave out what does not match.', levels: { 1: 'I have not said how the evidence is linked to the claim.', 2: 'The evidence covers the same topic, but it misses either the group the claim is about or the point the claim makes.', 3: 'The evidence is about the right group and the point of the claim.', 4: 'The evidence fits, and I can explain why I left the other evidence out.' } },
    sufficiency: { name: 'Sufficiency', meaning: 'Is the evidence enough', tip: 'Read your claim again and look for words that go beyond the data, such as “all students” or “always”. Narrow the claim, or find more evidence.', levels: { 1: 'I rely on one example or one story.', 2: 'I have data, but my conclusion goes beyond what the data shows.', 3: 'My conclusion fits the data I have.', 4: 'My conclusion fits the data, and I say what else is needed to be more certain.' } },
    'logical-reasoning': { name: 'Logical Reasoning', meaning: 'Is the reasoning sound', tip: 'Add one sentence that begins “This evidence supports the claim because…”, then one that names another factor that could affect the result.', levels: { 1: 'I repeat the claim instead of explaining it.', 2: 'I give a reason, but I mistake correlation for causation.', 3: 'I explain how the evidence supports the claim without assuming that one thing causes the other.', 4: 'I connect them, and name another factor that may affect the result.' } },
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
  { id: 'one', text: 'My friend sleeps 9 hours and got 9 out of 10. So sleeping a lot gives high marks.', answer: 'short', why: 'One person’s case is not enough to support a general conclusion.' },
  { id: 'link', text: 'Of 120 students, the groups that sleep longer have higher average marks. So in this group, hours of sleep and marks are linked.', answer: 'enough', why: 'The conclusion stays within the group surveyed and only says that the two are linked.' },
  { id: 'cause', text: 'Of 120 students, the groups that sleep longer have higher average marks. So one more hour of sleep will raise marks.', answer: 'short', why: 'This survey cannot prove a cause. It also cannot tell you how much marks would rise with one more hour of sleep.' },
];

/** The quiz of the reading: two things that rise together, and the third one behind them. */
const monthNames = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
export const months = viMonths.map((month, i) => ({ ...month, name: monthNames[i]! }));
export const guesses: Kind[] = [
  { id: 'ice', name: 'Ice cream causes sunburn', vi: '', meaning: 'This does not follow. Seeing two numbers rise together only shows a correlation. It is not enough to say that ice cream is the cause. Ultraviolet light from the sun burns skin.' },
  { id: 'burn', name: 'Sunburn makes people eat ice cream', vi: '', meaning: 'This is only a hypothesis, not something proven. Monthly numbers do not tell us whether sunburnt people went on to eat more ice cream.' },
  { id: 'third', name: 'Hot, sunny weather may raise both the demand for ice cream and the risk of sunburn', vi: '', meaning: 'This is the most reasonable answer. Look at the third chart: the months with strong sun are also the months with more ice cream sold and more sunburn. The weather may be a third factor that affects the other two.' },
];
/** A new case to try the idea on: does each sentence speak of a link, or of a cause? */
export const linkKinds: Kind[] = [
  { id: 'link', name: 'A link', vi: 'correlation', meaning: 'Two things often go together.' },
  { id: 'cause', name: 'A cause', vi: 'causation', meaning: 'One thing makes the other change.' },
];
export const linkOrCause: Item[] = [
  { id: 'tend', text: 'At this school, students who go to the library more often tend to get higher literature marks.', answer: 'link', why: '“Tend to” only says that two things often go together. This survey is enough for you to write that.' },
  { id: 'raise', text: 'Going to the library helps students raise their literature marks.', answer: 'cause', why: '“Helps raise” is about a cause. This survey is not enough: students who love reading may both visit the library often and do well in literature.' },
  { id: 'together', text: 'Library visits and literature marks are positively correlated.', answer: 'link', why: '“Positively correlated” means that the two tend to rise or fall together. It does not say which one causes the other.' },
  { id: 'force', text: 'If the school makes every student go to the library, literature marks will rise.', answer: 'cause', why: 'This predicts that going to the library will make marks rise, so it is still about a cause. This survey did not test that.' },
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
