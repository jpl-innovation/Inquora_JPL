import type { Item, Kind, LessonContent, Suggestion } from '../lesson-type.ts';
import { claim, months as viMonths, survey as viSurvey } from './lesson.ts';
import type { EvidenceItem } from './lesson.ts';

export { claim, dots } from './lesson.ts';
export type { EvidenceItem } from './lesson.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'How far can evidence go?', video: 'Claim, Evidence, Reasoning', concepts: 'Eight ideas to know', 'case-study': 'Does ice cream cause sunburn?',
    simulation: 'Claim & Evidence Workspace', 'self-assessment': 'Score your own argument', reflection: 'Look back at your argument', save: 'Save your argument',
  },
  lead: 'A claim that sounds good is not always true. This lesson helps you see whether the evidence really supports it.',
  goals: [
    'tell fact, opinion and claim apart',
    'choose relevant evidence and know when it is enough',
    'tell correlation and causation apart',
    'write an argument with a claim, evidence and reasoning',
  ],
  parts: [
    { term: 'Claim', vi: 'the point you argue', text: 'Heavy social media use goes together with poorer sleep.', tone: 'coral' },
    { term: 'Evidence', vi: 'what backs it up', text: 'In one survey, students who scrolled before bedtime usually rated their sleep lower.', tone: 'sky' },
    { term: 'Reasoning', vi: 'how the two connect', text: 'The survey asked the right group about the two things in the claim, so it shows a link.', tone: 'yellow' },
  ],
  first: { label: 'Does sleeping longer make you do better at school?', hint: 'Write what you think now and why. You will read it again at the end. You can skip this.', placeholder: 'For example: Yes, because enough sleep keeps me alert.', tips: ['What have you seen that makes you think so?'] },
  video: {
    recorded: null,
    transcript: [
      'Hello. You have a question, and you have sources. Now it is time to ask: is what I read enough to reach a conclusion?',
      'A fact is something you can check. An opinion is a personal view. A claim is something you say is true and must defend with evidence.',
      'A good argument has three parts. Claim: what you want to say. Evidence: what supports it. Reasoning: why that evidence supports the claim.',
      'Evidence must be relevant: the right group of people and the right topic. And it must be enough: one number or one story is often not enough.',
      'Be careful with the easiest mistake. Two things that go together are called correlation. One thing making another happen is called causation. Correlation does not mean causation.',
      'In the Simulation step, you will weigh the evidence and then write your own argument.',
    ],
    keyPoints: ['A claim needs evidence, and evidence needs an explanation.', 'Even relevant evidence may not be enough.', 'Going together does not mean one causes the other.'],
  },
  concepts: [
    { term: 'Fact, Opinion, Claim', vi: 'three kinds of statement', text: 'A fact can be checked with reliable evidence. An opinion is a person’s belief or judgement. A claim is something a researcher puts forward and tries to defend with evidence.', example: '“Social media is harmful” is an opinion. “Using social media too much goes together with poorer sleep” is a claim.', note: 'Can you check it, is it a view, or must it be defended?' },
    { term: 'Claim', vi: 'the point you argue', text: 'A claim is the main point you want readers to consider. It needs to be specific and linked to the research question.', example: '“Social media affects students” is too vague: affects what, and who?', note: 'What are you trying to say?' },
    { term: 'Evidence', vi: 'what backs it up', text: 'Evidence is information used to support a claim: data, research results, observations, interviews.', example: 'Hours of phone use tell you about a habit, but alone they do not prove that phones make sleep worse.', note: 'What information supports the claim?' },
    { term: 'Reasoning', vi: 'why the evidence fits', text: 'Reasoning explains how and why the evidence supports the claim. Without it, the evidence just sits next to the claim and does not connect.', note: 'Why does this evidence support the claim?' },
    { term: 'Relevance', vi: 'how well it matches', text: 'Evidence is relevant when it is about the same group of people, the same factor and the same situation as the claim.', example: 'Data about adults may not be true for students, even on the same topic.', note: 'Is it about what the claim is about?' },
    { term: 'Sufficiency', vi: 'whether it is enough', text: 'Evidence is sufficient when there is enough of it, and it is good enough, to reach a conclusion. One number or one study is often not enough for a broad claim.', note: 'Is it enough to conclude?' },
    { term: 'Correlation, Causation', vi: 'a link or a cause', text: 'Correlation means two variables tend to change together. Causation means a change in one variable causes a change in the other.', example: 'Students who sleep longer may also get higher marks. But study habits, stress or the school setting may affect both.', note: 'Just because two things change together doesn’t mean one causes the other.' },
    { term: 'Evidence-based Argument', vi: 'an argument backed by evidence', text: 'The three parts must go together. Evidence without reasoning is hard to follow. A claim without evidence is only a statement.', note: 'Claim + Evidence + Reasoning' },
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
  { id: 'fact', name: 'Fact', vi: 'can be checked', meaning: 'You can check it with data.' },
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
  { id: 'chart', short: 'Chart', show: 'chart', text: 'Chart: each dot is one student.', answer: 'support', why: 'The dots generally rise from left to right, so students who slept longer tended to get higher marks. However, many dots are spread out, so the pattern does not hold for everyone.' },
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

/** The case study: two things that rise together, and the third one behind them. */
const monthNames = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
export const months = viMonths.map((month, i) => ({ ...month, name: monthNames[i]! }));
export const guesses: Kind[] = [
  { id: 'ice', name: 'Ice cream causes sunburn', vi: '', meaning: 'So eating ice cream in an air-conditioned room burns you too? Something seems to be missing.' },
  { id: 'burn', name: 'Sunburn makes people eat ice cream', vi: '', meaning: 'Some people might eat ice cream because they got sunburnt. But why do people who haven’t been sunburnt eat ice cream too?' },
  { id: 'third', name: 'A third thing is behind both', vi: '', meaning: 'Yes. In hot, sunny months, people eat more ice cream and also burn more easily.' },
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
