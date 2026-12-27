import type { PathSlug, PosterStep, ReportStep } from '../../lib/types.ts';
import type { Kind, Word } from '../lesson-type.ts';
import { judgeQuestions as asked } from './guide.ts';

/** What each step teaches, before the student does it with their own project. */
export const guide: Record<ReportStep | PosterStep, { milestone: string; title: string; lead: string; learn: string[]; criterion?: string }> = {
  'read-report': { milestone: 'The Research Report Explorer', title: 'Read a sample report', lead: 'Before you write a report, see which parts it has and what job each part does.', learn: ['A report has six parts, and each answers a different question.', 'In Results, describe what you found. In Discussion, explain what it means.', 'A good report is open about its own limitations.'] },
  ask: { milestone: 'The Research Question Lab', title: 'Your project’s question', lead: 'This question guides your whole project. Choose one you can answer in a few weeks.', learn: ['Go from a topic to a problem, and only then to a question.', 'Choose a group you can reach, such as classmates or other students at your school.', 'If it would take months or cost a lot of money, narrow it down.'], criterion: 'question' },
  literature: { milestone: 'The Literature Review Studio', title: 'What do others already know?', lead: 'Write each study in a row. Side by side, you will see what exists and what is still missing.', learn: ['Note the same kind of information for every study, so you can compare.', 'Read down the columns, not only across the rows.', 'A Research Gap is a question earlier studies have not fully answered, perhaps because they left out the group you want to study.'], criterion: 'literature' },
  method: { milestone: 'The Methodology Designer', title: 'How will you do it?', lead: 'Choose a method that fits your question, then write it clearly enough for a classmate to repeat.', learn: ['The question decides the method, not the other way round.', 'Try your questionnaire with two or three friends before you send it to everyone.', 'People taking part need to know the aim, agree, and be free to stop.'], criterion: 'method' },
  data: { milestone: 'The Data Analysis Lab', title: 'What does your data show?', lead: 'Type in your numbers, look at the chart, then describe in words what you see.', learn: ['Look at the chart first, then at the numbers.', 'If you only look at the average, you might miss unusually high or low values.', 'A link between two things does not prove that one causes the other.'], criterion: 'data' },
  write: { milestone: 'The Research Report Builder', title: 'Write your report', lead: 'What you did in earlier steps can go straight in here. What is left is making it flow.', learn: ['Write Methodology and Results first, because you already have them.', 'Write Discussion and Conclusion last.', 'Each part does one job only. If a sentence strays, move it.'], criterion: 'report' },
  'read-poster': { milestone: 'The Poster Explorer', title: 'Read a sample poster', lead: 'People stand in front of a poster only briefly. See how a poster uses that time.', learn: ['A poster is not a tiny report.', 'Results take the most space.', 'Keep the text short so people have room to ask questions.'] },
  findings: { milestone: 'The Key Findings Selector', title: 'Choose what matters most', lead: 'Pick up to three ideas from your report, put the strongest first, then make each one short.', learn: ['Keep ideas that answer your research question directly.', 'Drop ideas that need a long explanation.', 'Add a number if you have one.'], criterion: 'findings' },
  chart: { milestone: 'The Data Visualisation Studio', title: 'One chart, one idea', lead: 'Choose a chart that fits your data, then give it a title that says what people should see.', learn: ['Use a scatter plot to look for a relationship between two variables. Use a bar chart to compare groups.', 'Bars always start at 0, or the gap looks bigger than it is.', 'Make the title say what you found, not just name the two axes.'], criterion: 'chart' },
  design: { milestone: 'The Poster Design Studio', title: 'Design your poster', lead: 'Drag the blocks where you want them. You can also use the buttons on each block.', learn: ['Eyes move left to right, top to bottom. Arrange your poster in that order.', 'Empty space lets eyes rest, so do not fill it all.', 'Step back three metres. Can you still read the title?'], criterion: 'design' },
  present: { milestone: 'The Research Presentation Arena', title: 'Present and answer questions', lead: 'These are questions listeners often ask. Answer out loud first, then note your main points.', learn: ['Hear the whole question before you answer.', 'Answer with details from your own study.', 'If you do not know, say so, and say how you would find out.'], criterion: 'present' },
};

/** Hard words of each pathway. */
export const words: Record<PathSlug, Word[]> = {
  'research-report': [
    { term: 'Introduction', vi: 'the opening', meaning: 'Says what the problem is and why it is worth studying.' },
    { term: 'Literature Review', vi: 'what others found', meaning: 'What others have found, and what is still missing.' },
    { term: 'Research gap', vi: 'the missing piece', meaning: 'A question earlier studies have not fully answered, perhaps because they left out the group you want to study.' },
    { term: 'Methodology', vi: 'how you did it', meaning: 'What you did, with whom, and in what order.' },
    { term: 'Results', vi: 'what you found', meaning: 'What the data shows, without explaining yet.' },
    { term: 'Discussion', vi: 'what it means', meaning: 'What the results mean and which groups they might apply to.' },
    { term: 'Consent', vi: 'agreeing to join', meaning: 'People know the aim, agree, and can stop at any time.' },
    { term: 'Limitation', vi: 'weak point', meaning: 'What the study could not do, or could not answer.' },
  ],
  'research-poster': [
    { term: 'Key finding', vi: 'main result', meaning: 'The most important thing you found, in one sentence.' },
    { term: 'Scatter plot', vi: 'dot chart', meaning: 'Each dot shows two measurements for the same person. Use it to see whether two variables are related.' },
    { term: 'Bar chart', vi: 'column graph', meaning: 'Each bar is one group. Use it to compare groups.' },
    { term: 'Axis', vi: 'side line', meaning: 'The horizontal and vertical lines on a chart. Label both to show what they measure.' },
    { term: 'Layout', vi: 'arrangement', meaning: 'How the parts are placed on a poster.' },
    { term: 'Q&A', vi: 'questions and answers', meaning: 'The part where listeners ask you questions.' },
  ],
};

export const methods: (Kind & { fits: string })[] = [
  { id: 'survey', name: 'Survey', vi: 'asking many people', meaning: 'Ask many people the same set of questions.', fits: 'Good when you want to know how common something is, or whether two things go together.' },
  { id: 'interview', name: 'Interview', vi: 'a deep talk', meaning: 'Talk to a few people in depth.', fits: 'Good when you want to understand why people think or act that way.' },
  { id: 'experiment', name: 'Experiment', vi: 'a controlled test', meaning: 'Change one thing and keep everything else the same.', fits: 'Good when you want to know whether one thing causes another.' },
  { id: 'observation', name: 'Observation', vi: 'watching and noting', meaning: 'Watch and write down what happens.', fits: 'Good when you want to know what people do, not what they say they do.' },
];
export const feasible: Kind[] = [
  { id: 'time', name: 'Time', vi: '', meaning: 'I can finish it in the time I have.' },
  { id: 'people', name: 'People taking part', vi: '', meaning: 'I can reach enough people to ask.' },
  { id: 'measure', name: 'Measurable', vi: '', meaning: 'I know what I will count, measure or ask.' },
  { id: 'safe', name: 'Safe', vi: '', meaning: 'No one gets hurt or has private details shared.' },
];

// Only the words that differ: the question in both languages and `from` stay as they are.
const said: Record<string, [part: string, good: string[]]> = {
  why: ['Question', ['Say who needs the answer', 'Describe a real event that made you curious']],
  new: ['Literature', ['Mention a source you read', 'Describe the gap in existing research accurately']],
  method: ['Method', ['Link the method to your question', 'Compare it with another one you considered']],
  who: ['Method', ['Say how many people and how you chose them', 'Say which group has not been asked']],
  ethics: ['Method', ['They knew the aim and agreed', 'No one can be recognised in your work']],
  surprise: ['Data', ['Point to one spot on your chart', 'Say why you think it is different']],
  cause: ['Conclusion', ['Tell correlation apart from causation', 'Give another possible explanation']],
  limits: ['Conclusion', ['Name a real limitation, not “there are none”', 'Say how it affects your conclusion']],
  next: ['Conclusion', ['One specific change', 'What that change helps you answer better']],
  use: ['Conclusion', ['One specific person or group', 'One thing they can do right away']],
};

/** What listeners and judges often ask. INQUORA's own list; the team can add the ones their judges really asked. */
export const judgeQuestions: typeof asked = asked.map((q) => {
  const [part, good] = said[q.id]!;
  return { ...q, part, good };
});
