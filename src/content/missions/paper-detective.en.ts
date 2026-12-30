import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'source-detective',
  tone: 'sky',
  art: 'source',
  minutes: '10-15',
  real: true,
  note: 'This uses a short version of a real study. The numbers are the same as in the original. Linh, Khôi and An are made up.',
  stages: [
    {
      id: 'meet',
      name: 'Meet it',
      title: 'What is this study about?',
      say: { who: 'linh', text: 'Hi. The school newspaper asked our team to check a story: “Science proves social media makes students sleep badly.” It points to a study. I found the original, so let’s read it together.' },
      blocks: [
        { type: 'read', id: 'meet-read', paper: ['background', 'question'] },
        {
          type: 'ask',
          id: 'about',
          question: 'What does this study mainly look at?',
          options: [
            { id: 'timetable', text: 'How the school timetable affects grades.', why: 'The study is not about timetables or grades. Read the Research Question again: which two things are being linked?' },
            { id: 'sleep', text: 'How using social media is related to teenagers’ sleep.', right: true, why: 'The researchers looked at how social media use related to bedtime and how well students said they slept. They also checked whether parents’ rules changed those links.', then: 'So this is the study the story talks about. Now let’s see how they did it.' },
            { id: 'income', text: 'How parents’ income is related to their children’s education.', why: 'Parents do appear in the study, but through their rules before sleep, not their income.' },
          ],
        },
      ],
    },
    {
      id: 'inspect',
      name: 'Method',
      title: 'How did they do the study?',
      say: { who: 'khoi', text: 'I’m looking at the method. You know who took part and how they answered. We need one more detail to judge who this [[sample|sample]] might represent.' },
      blocks: [
        {
          type: 'read',
          id: 'inspect-read',
          title: 'Facts about the study',
          rows: [
            ['Participants', '2,021 teenagers'],
            ['Age', '11 to 17'],
            ['Place', 'The Netherlands'],
            ['Design', '[[Longitudinal|longitudinal]], asked twice, one year apart'],
            ['How data was collected', 'A questionnaire that students [[answered themselves|self-report]]'],
          ],
          source: 'Shortened from the Methods section of the original study',
        },
        {
          type: 'ask',
          id: 'missing',
          who: 'khoi',
          question: 'What else would help you understand the sample better?',
          options: [
            { id: 'chosen', text: 'How the participants were chosen.', right: true, why: 'Knowing how the researchers chose the participants helps you judge how similar they are to other teenagers and whether the results might apply elsewhere.', then: 'I looked it up in the original. They came from six secondary schools and answered on a computer during school hours. One school withdrew along the way. So we cannot assume the results apply to all young people or to students in Vietnam.' },
            { id: 'opinion', text: 'Whether the authors like social media.', why: 'That might be interesting, but it does not tell you who was asked.' },
            { id: 'apps', text: 'Which apps the students like most.', why: 'That is another question about social media. It does not tell you how this group was chosen.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      name: 'Evidence',
      title: 'Is that what the evidence says?',
      say: { who: 'an', text: 'I drafted a sentence for the post. Can you compare it with the two findings and see whether the evidence supports it?' },
      blocks: [
        {
          type: 'read',
          id: 'evidence-read',
          title: 'Two results from the study',
          rows: [
            ['Bedtime', 'At the follow-up a year later, students who had used social media more often tended to go to bed later. [[β|beta]] = 0.14, [[p|p-value]] < 0.001'],
            ['Sleep quality', 'How often they used social media did not predict how well they felt they slept one year on. Not [[statistically significant|significant]].'],
          ],
          source: 'Results 3.3, Table 2',
        },
        { type: 'read', id: 'draft', board: true, title: 'An’s draft', text: ['The study proves that using social media often makes students sleep badly.'] },
        {
          type: 'ask',
          id: 'supported',
          who: 'an',
          question: 'Do the results support this claim?',
          options: [
            { id: 'yes', text: 'Yes, that is what the results show.', why: 'Read the second row again. For sleep quality the study found no statistically significant relationship. And “proves … makes” is about a cause.' },
            { id: 'no', text: 'No, the sentence goes further than the results.', right: true, why: 'The study found that more frequent social media use [[predicts|predict]] a later bedtime. The result for sleep quality was not statistically significant. Asking the same questions twice is also not enough to say that one causes the other.', then: 'Good thing I asked. I’ll change it to: “In this study, students who used social media more often tended to go to bed later the following year.”' },
          ],
        },
      ],
    },
    {
      id: 'verdict',
      name: 'Verdict',
      title: 'What do you make of this study?',
      say: { who: 'linh', text: 'Time to answer the school newspaper. What should our team say about this study?' },
      blocks: [
        {
          type: 'read',
          id: 'verdict-read',
          title: 'What we know so far',
          rows: [
            ['Size', '2,021 young people, of whom 1,422 answered both surveys, one year apart'],
            ['Data', 'Students answered a questionnaire about themselves'],
            ['Found', 'Using social media more often goes together with a later bedtime'],
            ['Does not tell us', 'Whether one causes the other'],
          ],
        },
        {
          type: 'ask',
          id: 'verdict',
          question: 'Which verdict is the fairest?',
          options: [
            { id: 'proves', text: 'The study proves that social media causes sleep problems in all teenagers.', why: 'Two words go too far: “causes” and “all”. The study found a relationship, in one group of Dutch students.' },
            { id: 'useless', text: 'The study cannot be trusted, because it only used a questionnaire.', why: 'Questionnaires have weak points, but that does not make them worthless. A survey of more than two thousand students, 1,422 of whom answered twice, still tells us a lot.' },
            { id: 'careful', text: 'The study gives us useful evidence, but we need to consider the limits of how the researchers collected it.', right: true, why: 'A study with limits is still useful. A good reader can say both: what it shows, and what it does not show.', then: 'I’ll send this to the newspaper right away. Can you add a sentence in your own words?' },
          ],
        },
        {
          type: 'write',
          id: 'reply',
          label: 'Write the answer to the school newspaper',
          hint: 'One or two sentences: what the study shows, and what it does not show.',
          tips: ['Are you talking about bedtime or about sleep quality?', 'Is there a word about causes?', 'Will the reader know who was asked?'],
          max: 500,
          rules: [
            { rule: 'cause', say: 'You used “{word}”. It is about a cause, but the study only shows two things that go together.' },
            { rule: 'like', re: '\\bprove[sd]?\\b', say: '“{word}” is a very strong word. A study usually “shows” something and rarely “proves” it.' },
            { rule: 'like', re: '\\ball (students|teenagers|people)|\\bevery(one|body)?\\b', say: '“{word}” is wider than the group that was asked. The study asked one group of students in the Netherlands.' },
            { rule: 'short', least: 8, say: 'This has only {word} words. The reader will want to know: who was asked, and what was found?' },
          ],
          good: 'No word seems to go too far. Read it aloud once and see whether a friend understands it.',
          sample: {
            text: 'In a study of 2,021 students in the Netherlands, those who used social media more often tended to go to bed later at the one-year follow-up. The study could not establish the cause and found no statistically significant link with sleep quality.',
            why: 'It says who was asked and what was found, and it stops where the evidence stops.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'File: checking a study',
    name: { of: 'reply' },
    rows: [
      { label: 'My answer to the school newspaper', of: ['reply'] },
      { label: 'What the study looks at', of: ['about'] },
      { label: 'What else to know about the sample', of: ['missing'] },
      { label: 'Does the evidence support the claim that social media makes students sleep badly?', of: ['supported'] },
      { label: 'My verdict on the study', of: ['verdict'] },
    ],
  },
  close: 'Do not believe a conclusion right away. Look at how they did it, what they found, and what they did not find.',
};
export default mission;
