import type { Same } from './same-shape.ts';
import type { opening as viOpening, waiting as viWaiting } from './vi-start.ts';

export const opening: Same<typeof viOpening> = {
  hello: 'Hi',
  you: 'there',
  first: ['A place to practise research, starting with ', 'what you’re curious about', '.'],
  facts: [
    ['The study you’re about to read is based on answers from ', '2,021 students', '.'],
    ['Two things happening together ', 'doesn’t mean one caused the other', '.'],
    ['A good question tells you ', 'who to ask and what to ask about', '.'],
    ['Good researchers say ', 'what they still don’t know', '.'],
  ],
  title: 'A few questions to find a lesson that suits you',
  skip: 'Skip',
  back: 'Back',
  at: (n, all) => `Step ${n} of ${all}`,
  asks: {
    level: {
      ask: 'Have you ever done research?',
      hint: 'For example, asking your classmates what they think and writing down the results.',
      all: { new: 'Never', first: 'I’m doing it for the first time', some: 'Yes, at least once' },
    },
    work: {
      ask: 'What do you need research for right now?',
      hint: 'Choose the one that fits you best.',
      all: { learn: 'No topic yet, I want to learn first', school: 'Homework or a school project', contest: 'A competition project', own: 'A topic I want to explore myself' },
    },
    start: {
      ask: 'What would you like to start with?',
      hint: 'You can do all the other lessons whenever you like.',
      all: {
        question: 'Choosing a topic and a research question', sources: 'Finding sources I can trust', evidence: 'Understanding data and results',
        writing: 'Writing and citing sources', project: 'Collecting data, making a report or poster', unsure: 'I’m not sure yet',
      },
    },
  },
  name: 'What should INQUORA call you?',
  nameHint: 'Use a nickname, not your real name. You can leave this empty.',
  nameLabel: 'Nickname',
  share: 'Send my three answers, my language and the time to the INQUORA team to help improve the lessons. My nickname is not sent.',
  keep: 'Would you like to save your answers and your work in this browser?',
  yes: 'Save on this device',
  no: 'Don’t save, just browse',
  done: 'Done',
  result: (name) => (name ? `${name}, take a look around first.` : 'Take a look around first.'),
  suits: 'When you’re ready to learn, you could start with',
  why: {
    question: 'Because you want to choose a topic and a research question.',
    sources: 'Because you want to find sources you can trust.',
    evidence: 'Because you want to understand data and results.',
    writing: 'Because you want to write and cite sources.',
    project: 'Because you want to collect data and make a report or poster.',
    unsure: 'Because all research starts with a question.',
  },
  look: 'Look around',
  learn: 'Go to this lesson',
  practise: 'Try the exercise',
  offer: 'Not sure where to start?',
  offerAction: 'Answer three questions for a suggestion',
  change: 'Change my answers',
  bridge: {
    learn: null,
    school: 'You have homework or a school project. Research Report takes you through it step by step, from the question to the printed report.',
    contest: 'You have a competition project. Do the Research Report first, then use the Research Poster to practise answering the judges.',
    own: 'You’re curious about a topic. When you’re ready, turn it into your own research in Stage 2.',
  },
  settingsTitle: 'Suggestions for you',
  settingsText: 'INQUORA uses these three answers to suggest a lesson on the Home page.',
  none: 'You haven’t answered the three questions yet.',
  cover: 'Notebook cover when the site opens',
  covers: { on: 'Show', off: 'Don’t show' },
};
export const waiting: Same<typeof viWaiting> = {
  opening: 'Opening the page…',
  slow: 'This page is taking longer than usual. Your saved work is not affected.',
  again: 'Try again',
};
