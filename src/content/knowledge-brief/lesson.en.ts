import type { Ref } from '../../lib/citation.ts';
import type { SourceId } from '../../lib/types.ts';
import type { Kind, LessonContent } from '../lesson-type.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'Many sources, one story', video: 'Summarising or synthesising?', concepts: 'Eight ideas to know', 'case-study': 'Three separate sentences become one paragraph',
    simulation: 'Knowledge Brief Editor', 'self-assessment': 'Score your own brief', reflection: 'Look back at your brief', save: 'Save your Knowledge Brief',
  },
  lead: 'A Knowledge Brief is a short text that brings together what you’ve learned from many sources so readers can quickly get an accurate picture of the topic.',
  goals: ['tell summarising and synthesising apart', 'pick out the main ideas and figures from each source', 'see how the sources are alike and different', 'write a clear brief with citations'],
  parts: [
    { term: 'Topic & Background', vi: 'what it is about', text: 'What is your topic, who is it about, and why does it matter?', tone: 'yellow' },
    { term: 'Key Findings', vi: 'main results', text: 'What do the sources show together?', tone: 'sky' },
    { term: 'Supporting Evidence', vi: 'evidence behind them', text: 'Which numbers and examples support that?', tone: 'coral' },
    { term: 'Key Takeaways', vi: 'what to remember', text: 'What should the reader remember, and what is still uncertain?', tone: 'green' },
    { term: 'References', vi: 'sources you used', text: 'Which sources did you use?', tone: 'mint' },
  ],
  first: { label: 'You have to read three articles to write one paragraph. How do you do it?', hint: 'Write how you usually do it. You will compare at the end of the lesson. You can skip this.', placeholder: 'For example: I summarise each article, then put them together.', tips: ['Which article do you read first, and what do you note down?'] },
  video: {
    recorded: null,
    transcript: [
      'Hi there. You already know how to choose sources, look at evidence and write citations. Now we bring it all together.',
      'When you summarise, you pick out the main ideas from one source and explain them briefly. When you synthesise, you connect ideas from several sources to see the bigger picture.',
      'If you write “source A says this, source B says that”, that is still only summarising. Ask: where are the sources alike, where are they different, and why?',
      'A difference does not always mean someone is wrong. Studies may ask different groups of people, in different ways.',
      'A Knowledge Brief has five parts: Topic & Background, Key Findings, Supporting Evidence, Key Takeaways and References.',
      'In the Simulation step, you choose three sources, take the main ideas, group them, then write your own brief.',
    ],
    keyPoints: ['A summary is about one source. A synthesis joins many sources.', 'Look for both what is alike and what is different.', 'Every idea in the brief has a source behind it.'],
  },
  concepts: [
    { term: 'Summarising', vi: 'making it shorter', text: 'Saying the main ideas of one source in fewer words, while keeping the meaning.', example: 'A ten-page article becomes a few sentences: aim, method, main result.', note: 'One source, a few main ideas.' },
    { term: 'Synthesising', vi: 'joining sources', text: 'Combining information from several sources to see the bigger picture: where the sources agree, where they differ and where they contradict each other.', example: 'Three studies find the same trend, but it is stronger in some studies than in others.', note: 'Many sources, one picture.' },
    { term: 'Summary, Synthesis', vi: 'you need both', text: 'A summary helps you understand each source. A synthesis helps you understand the whole topic.', note: 'Understand each source first, then join them.' },
    { term: 'Key information', vi: 'what matters most', text: 'As you read, look for: aim, main idea, method, results and limitations. Not every detail needs to go in the brief.', note: 'Aim, main idea, method, results, limitations.' },
    { term: 'Patterns', vi: 'same and different', text: 'Group the findings by theme, then see whether they point the same way, explain it differently or disagree.', example: 'Results can differ because different groups were asked, or a different method was used.', note: 'Alike, different, or against each other?' },
    { term: 'Academic coherence', vi: 'ideas that connect', text: 'Ideas link to each other in a sensible way. Every paragraph serves the same aim.', note: 'Does this sentence lead to the next one?' },
    { term: 'Brief structure', vi: 'the five parts', text: 'Topic & Background, Key Findings, Supporting Evidence, Key Takeaways, References.', note: 'Background, findings, evidence, takeaways, sources.' },
    { term: 'Review', vi: 'reading it again', text: 'Check four things: is the content right, do the ideas connect, have the sources been joined, and do the citations match?', note: 'Content, coherence, synthesis, citation.' },
  ],
  words: [
    { term: 'Theme', vi: 'group of ideas', meaning: 'One shared idea that many sources talk about.' },
    { term: 'Finding', vi: 'what was found', meaning: 'Something a study found out.' },
    { term: 'Background', vi: 'the setting', meaning: 'What the reader needs to know before hearing the results.' },
    { term: 'Takeaway', vi: 'what to remember', meaning: 'What the reader should remember after reading.' },
  ],
  rubric: {
    content: { name: 'Content Accuracy', meaning: 'Does the content match the sources?', levels: { 1: 'I included ideas that none of the sources mention.', 2: 'Mostly right, but in places I said more than the source does.', 3: 'Every idea matches what the sources say.', 4: 'Every idea is right, and I say clearly what the sources have not answered.' } },
    logic: { name: 'Logical Organisation', meaning: 'Are the ideas clearly linked?', levels: { 1: 'The sentences stand apart.', 2: 'My ideas follow a logical order, but I sometimes jump from one idea to the next without explaining the link.', 3: 'The parts connect and are easy to follow.', 4: 'The parts connect, and every sentence serves the topic.' } },
    synthesis: { name: 'Synthesis', meaning: 'Are the sources joined together?', levels: { 1: 'I retell one source after another.', 2: 'I say what is alike, but not what is different.', 3: 'I say both what is alike and what is different.', 4: 'I say what is alike and different, and explain why they differ.' } },
    citation: { name: 'Citation', meaning: 'Are the citations complete and matching?', levels: { 1: 'I have not named sources in my text.', 2: 'I cited my sources in some places but missed a few others.', 3: 'All three sources are cited in the text.', 4: 'All three sources are cited in the right places and match the References.' } },
  },
  reflection: { label: 'Next time you have to read many sources, where will you start?', hint: 'What will you do differently from the approach you described at the start?' },
};

/** What each practice source found. Made up, and in step with the clues in The Source Detective. */
export const findings: Record<SourceId, { found: string; data: string; ref: Ref }> = {
  journal: {
    found: 'Students who used social media more in the hour before bed often rated their sleep quality lower. This link was weaker for those who went to bed on time.',
    data: '412 students at three schools filled in a questionnaire themselves.',
    ref: { type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Social media use before bedtime and sleep quality among high school students', place: 'Journal of School Sleep' },
  },
  report: {
    found: '46% of respondents said that messages and notifications had kept them up later than planned.',
    data: '5,200 people aged 15 to 24 in 12 provinces.',
    ref: { type: 'book', authors: 'Institute for Youth Surveys', year: '2023', title: 'Young people and digital devices: A survey report', place: 'Institute for Youth Surveys' },
  },
  book: {
    found: 'Teenage sleep is affected by many things at once: the body clock, school start times and study pressure. The book says nothing about social media.',
    data: 'Each chapter has a list of studies you can look up.',
    ref: { type: 'book', authors: 'Lê, Quang Vinh', year: '2009', title: 'Teenage sleep', place: 'Trăng Khuyết Press' },
  },
  news: {
    found: 'Three students tell why they doze off: late extra classes, gaming, and scrolling before bed.',
    data: 'Three stories, plus comments from two parents and a doctor.',
    ref: { type: 'web', authors: 'Phạm, Hải Yến', year: '2025', title: 'Why is your child dozing off in class?', place: 'School Beat News' },
  },
  website: {
    found: 'The writer quit social media for seven days and felt they slept better.',
    data: 'One person, aged 27, keeping their own notes.',
    ref: { type: 'web', authors: 'Sao Đêm', year: '2026', title: 'I quit social media for 7 days and slept so much better!', place: 'saodem.example' },
  },
};

export const themes: Kind[] = [
  { id: 'link', name: 'Social media use is linked to poorer sleep', vi: '', meaning: 'This source links social media use to poorer sleep.' },
  { id: 'other', name: 'Other factors', vi: '', meaning: 'This source mentions other reasons.' },
  { id: 'both', name: 'Both', vi: '', meaning: 'This source says both things.' },
];

/** The case study: three summaries that turn into one paragraph. */
export const three = [
  { id: 'A', text: 'Source A: Students who scroll a lot before bed often sleep worse.', role: 'Same point' },
  { id: 'B', text: 'Source B: Notifications and messages can disturb bedtime.', role: 'Same point' },
  { id: 'C', text: 'Source C: The strength of the link varies with each person’s habits.', role: 'Different point' },
];
export const joined = [
  'Studies suggest that social media use, especially before bedtime, may be linked to lower sleep quality among students.',
  'However, this link is not the same for everyone, because personal habits and lifestyle may also play a part.',
];
