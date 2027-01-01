import type { Ref } from '../../lib/citation.ts';
import type { SourceId } from '../../lib/types.ts';
import type { Item, Kind, LessonContent } from '../lesson-type.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'Many sources, one story', concepts: 'Summarising and synthesising',
    simulation: 'Knowledge Brief Editor', 'self-assessment': 'Score your own brief', reflection: 'Look back at your brief', save: 'Save your Knowledge Brief',
  },
  tryIt: 'From 3 separate sentences to 1 clear paragraph',
  lead: 'A Knowledge Brief is a short text that combines information from many sources, so readers get the main ideas quickly and accurately.',
  goalsTitle: 'After this lesson, you will know how to:',
  goals: ['Tell summarising and synthesising apart', 'Pick out the main ideas and important figures from each source', 'See how the sources are alike and different', 'Write a clear Knowledge Brief with complete citations'],
  parts: [
    { term: 'Topic & Background', vi: 'What it is about', text: 'What is your topic, who is it about, and why does it matter?', tone: 'yellow' },
    { term: 'Key Findings', vi: 'Main results', text: 'What do the sources show together?', tone: 'sky' },
    { term: 'Supporting Evidence', vi: 'Evidence behind them', text: 'Which numbers and examples support that?', tone: 'coral' },
    { term: 'Key Takeaways', vi: 'What to remember', text: 'What should the reader remember, and what is still uncertain?', tone: 'green' },
    { term: 'References', vi: 'Sources you used', text: 'Which sources did you use?', tone: 'mint' },
  ],
  first: { label: 'If you had to read 3 articles to write 1 paragraph, how would you do it?', hint: 'Share how you usually do it. You will compare at the end of the lesson (optional).', placeholder: 'For example: I summarise each article, then join the ideas together.', tips: ['Which article do you read first, and what do you note down?'] },
  opening: {
    title: 'Summarising or synthesising?',
    lead: 'You already know how to choose sources, look at evidence and write citations. Now we bring it all together.',
    parts: [
      {
        title: 'Two different jobs',
        said: [
          [
            { term: 'Summarising', text: 'You pick out the main ideas from one source and explain them briefly.' },
            { term: 'Synthesising', text: 'You connect ideas from several sources to see the bigger picture.' },
          ],
        ],
        ask: 'What is the difference?',
        note: 'A summary is about one source. A synthesis joins many sources.',
      },
      {
        title: 'How to connect sources',
        said: [
          'If you write “source A says this, source B says that”, that is still only summarising. To synthesise, ask:',
          [
            { text: 'Where are the sources alike?' },
            { text: 'Where are they different?' },
            { text: 'Why are they different?' },
          ],
        ],
        ask: 'What do you look for when you compare sources?',
        note: 'Look for both what is alike and what is different.',
      },
      {
        title: 'When sources disagree',
        said: [
          'Different results do not always mean someone is wrong. The studies may:',
          [
            { text: 'Ask different groups of people.' },
            { text: 'Use different methods.' },
          ],
        ],
        ask: 'Two studies disagree. Which one is right?',
        note: 'Don’t choose too fast. Check who each study asked, and how.',
      },
      {
        title: 'The five parts of a Knowledge Brief',
        said: [
          [
            { text: 'Topic & Background.' },
            { text: 'Key Findings.' },
            { text: 'Supporting Evidence.' },
            { text: 'Key Takeaways.' },
            { text: 'References.' },
          ],
        ],
        ask: 'Which parts need a source behind them?',
        note: 'All of them. Every idea in the brief has a source behind it.',
      },
    ],
  },
  concepts: [
    { term: 'Summarising', vi: 'making it shorter', said: ['Summarising means presenting the main ideas of a source in a shorter form while preserving its central meaning. A summary removes unnecessary details and focuses on the most important information.', 'For example, a 10-page research article may be summarised into a few sentences describing its purpose, methodology, and main findings.'], ask: 'What does summarising do?', note: 'It condenses one source into its main ideas.' },
    { term: 'Synthesising', vi: 'joining sources', said: [
      'Synthesis involves combining information from multiple sources to develop a broader understanding of a topic. Instead of describing each source separately, researchers identify relationships between their findings:',
      [
        { text: 'Similarities.' },
        { text: 'Differences.' },
        { text: 'Contradictions.' },
      ],
      'For example, three studies about social media and sleep may reveal a shared pattern while differing in the strength of the reported relationship.',
    ], ask: 'What does synthesis do?', note: 'It connects findings across multiple sources.' },
    { term: 'Summarising vs. Synthesising', vi: 'you need both', said: [
      [
        { term: 'Summarising', text: 'Focuses on what an individual source says. It helps researchers understand individual studies.' },
        { term: 'Synthesising', text: 'Focuses on how different sources relate to one another. It allows researchers to develop an overall interpretation.' },
      ],
      'A strong research paper needs both.',
    ], ask: 'How do the two differ?', note: 'Summary: one source. Synthesis: connections across sources.' },
    { term: 'Key information', vi: 'what matters most', said: [
      'When reading a source, identify:',
      [
        { text: 'Its research purpose.' },
        { text: 'Its central argument.' },
        { text: 'Its methodology.' },
        { text: 'Its key findings.' },
        { text: 'Its limitations.' },
      ],
      'These elements help determine what information is useful for the research question. Not every detail in a source needs to be included in the final brief.',
    ], ask: 'What should be extracted?', note: 'Purpose, argument, methodology, findings, limitations.' },
    { term: 'Patterns', vi: 'same and different', said: [
      'After extracting information, organise the findings into common themes. Then compare the sources to find:',
      [
        { text: 'Conclusions that many sources support.' },
        { text: 'Different explanations.' },
        { text: 'Conflicting results.' },
      ],
      'Differences should not automatically be treated as errors because studies may use different populations, methods, or contexts.',
    ], ask: 'What patterns appear across sources?', note: 'Similarities, differences, and contradictions.' },
    { term: 'Academic coherence', vi: 'ideas that connect', said: ['Academic coherence refers to how logically ideas connect throughout a piece of writing. Each paragraph should contribute to the overall purpose, and transitions should make relationships between ideas clear.', 'A coherent brief does not simply list unrelated findings; it guides readers through a connected explanation.'], ask: 'Do ideas connect logically?', note: 'Each section should support the overall discussion.' },
    { term: 'Brief structure', vi: 'the five parts', said: [
      'A knowledge brief organises research findings into a concise and accessible document with five parts:',
      [
        { term: 'Topic & Background', text: 'Introduces the subject and context.' },
        { term: 'Key Findings', text: 'Presents what the sources agree on and where they differ.' },
        { term: 'Supporting Evidence', text: 'Provides data, examples, and citations.' },
        { term: 'Key Takeaways', text: 'Summarises the overall insights.' },
        { term: 'References', text: 'Lists the sources used.' },
      ],
    ], ask: 'What are the five main sections?', note: 'Background, findings, evidence, takeaways, references.' },
    { term: 'Review', vi: 'reading it again', said: [
      'When you finish, read your brief again and ask:',
      [
        { term: 'Content', text: 'Is every claim supported?' },
        { term: 'Structure', text: 'Do the ideas follow a logical order?' },
        { term: 'Synthesis', text: 'Are the sources connected rather than merely listed?' },
        { term: 'Conclusion', text: 'Does it accurately reflect the evidence?' },
        { term: 'Citations', text: 'Are they consistent?' },
      ],
    ], ask: 'How can a brief be evaluated?', note: 'Content, structure, synthesis, conclusion, and citations.' },
  ],
  words: [
    { term: 'Theme', vi: 'group of ideas', meaning: 'One shared idea that many sources talk about.' },
    { term: 'Finding', vi: 'what was found', meaning: 'Something a study found out.' },
    { term: 'Background', vi: 'the setting', meaning: 'What the reader needs to know before hearing the results.' },
    { term: 'Takeaway', vi: 'what to remember', meaning: 'What the reader should remember after reading.' },
  ],
  rubric: {
    content: { name: 'Content Accuracy', meaning: 'Does the content match the sources?', tip: 'Put each sentence next to its source. If a sentence sounds more certain than the source, rewrite it.', levels: { 1: 'I included ideas that none of the sources mention.', 2: 'Mostly right, but in places I said more than the source does.', 3: 'Every idea matches what the sources say.', 4: 'Every idea is right, and I say clearly what the sources have not answered.' } },
    logic: { name: 'Logical Organisation', meaning: 'Are the ideas clearly linked?', tip: 'Read the whole text aloud. Where it jumps, add a linking sentence. Remove any sentence that does not serve the topic.', levels: { 1: 'The sentences stand apart.', 2: 'My ideas follow a logical order, but I sometimes jump from one idea to the next without explaining the link.', 3: 'The parts connect and are easy to follow.', 4: 'The parts connect, and every sentence serves the topic.' } },
    synthesis: { name: 'Synthesis', meaning: 'Are the sources joined together?', tip: 'Write one sentence with “both sources” and one with “in contrast”, then explain why the sources differ.', levels: { 1: 'I retell one source after another.', 2: 'I say what is alike, but not what is different.', 3: 'I say both what is alike and what is different.', 4: 'I say what is alike and different, and explain why they differ.' } },
    citation: { name: 'Citation', meaning: 'Are the citations complete and matching?', tip: 'Mark every idea that comes from a source. Add the author and year where they are missing, then check them against the reference list.', levels: { 1: 'I have not named sources in my text.', 2: 'I cited my sources in some places but missed a few others.', 3: 'All three sources are cited in the text.', 4: 'All three sources are cited in the right places and match the References.' } },
  },
  reflection: { label: 'Next time you have to read many sources, where will you start?', hint: 'What will you do differently from the approach you described at the start?' },
};

/** What each practice source found. Made up, and in step with the clues in The Source Detective. */
export const findings: Record<SourceId, { found: string; data: string; ref: Ref }> = {
  journal: {
    found: 'Students who used social media more in the hour before bed often rated their sleep quality lower. This link was weaker for those who went to bed on time.',
    data: '412 students at three schools filled in a questionnaire themselves.',
    ref: { type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Social media use before bedtime and sleep quality among high school students', place: 'Journal of School Sleep', volume: '12', issue: '2', pages: '45-60' },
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
    ref: { type: 'web', authors: 'Phạm, Hải Yến', year: '2025', title: 'Why is your child dozing off in class?', place: 'School Beat News', link: 'https://news.example/dozing-off' },
  },
  website: {
    found: 'The writer quit social media for seven days and felt they slept better.',
    data: 'One person, aged 27, keeping their own notes.',
    ref: { type: 'web', authors: 'Sao Đêm', year: '2026', title: 'I quit social media for 7 days and slept so much better!', place: 'saodem.example', link: 'https://saodem.example/7-days' },
  },
};

export const themes: Kind[] = [
  { id: 'link', name: 'Social media use is linked to sleep', vi: '', meaning: 'This source links social media use to sleep.' },
  { id: 'other', name: 'Other factors', vi: '', meaning: 'This source mentions other reasons.' },
  { id: 'both', name: 'Both', vi: '', meaning: 'This source says both things.' },
];

/** The quiz of the reading: three summaries that turn into one paragraph. */
export const roles: Kind[] = [
  { id: 'alike', name: 'Common ground', vi: '', meaning: 'Something several sources show.' },
  { id: 'unlike', name: 'A different angle', vi: '', meaning: 'Something only one source adds.' },
];
export const three: Item[] = [
  { id: 'A', text: 'Source A: Students who scroll a lot before bed often sleep worse.', answer: 'alike', why: 'This source links social media to poorer sleep. Source B points the same way.' },
  { id: 'B', text: 'Source B: Social media notifications and messages can disturb bedtime.', answer: 'alike', why: 'Like source A, this source shows that social media use is linked to sleep.' },
  { id: 'C', text: 'Source C: The strength of the link varies with each person’s habits.', answer: 'unlike', why: 'Only this source says that the link is not the same for everyone.' },
];
export const joined = [
  'Students who scroll a lot before bed often sleep worse (Source A), and notifications or messages can disturb bedtime (Source B).',
  'However, the strength of this link varies with each person’s habits (Source C).',
];
