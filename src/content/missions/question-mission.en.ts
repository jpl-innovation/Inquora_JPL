import type { Mission } from '../../lib/missions/type.ts';
import type { Direction, Topic, TreeData } from '../../lib/missions/tree.ts';
import { topics as starters } from '../question-builder/topics.ts';

// Contexts for the directions borrowed from the lesson's starter topics.
const borrowedWhen: Record<string, string[]> = {
  'homework': ['On weekday evenings', 'While doing homework at home', 'In exam weeks'],
  'exam-prep': ['Before the mid-term exam', 'In exam weeks', 'At weekends'],
  'extra-classes': ['During the school year', 'In the evenings', 'In the summer holiday'],
  'school-lunch': ['At school', 'At lunchtime', 'On full school days'],
  'snacks': ['After school', 'At break time', 'At weekends'],
  'at-home': ['At weekends', 'At dinner', 'Around Tet'],
};
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const reuse = (id: string): Direction[] =>
  starters.find((x) => x.id === id)!.areas.map((area) => ({
    id: area.id,
    name: cap(area.name.en),
    factors: area.factors.map((x) => ({ id: x.id, name: x.phrase.en })),
    issues: area.outcomes.map((x) => ({ id: x.id, name: x.phrase.en })),
    when: borrowedWhen[area.id]!,
  }));

const topics: Topic[] = [
  {
    id: 'social-media',
    name: 'Social media',
    about: 'How people use social media and how it fits into everyday life.',
    directions: [
    {
      id: 'education',
      name: 'Social media and education',
      factors: [{ id: 'education-f0', name: 'using social media during homework' }, { id: 'education-f1', name: 'watching study videos on social media' }, { id: 'education-f2', name: 'class group chats' }],
      issues: [{ id: 'education-i0', name: 'focus while studying' }, { id: 'education-i1', name: 'understanding of lessons' }, { id: 'education-i2', name: 'handing in work on time' }],
      when: ['While doing homework', 'During school hours', 'In exam weeks', 'At weekends'],
    },
    {
      id: 'sleep',
      name: 'Social media and sleep',
      factors: [{ id: 'sleep-f0', name: 'social media use before bedtime' }, { id: 'sleep-f1', name: 'time spent on social media during the day' }, { id: 'sleep-f2', name: 'social media notifications during sleep' }, { id: 'sleep-f3', name: 'social media use and sleeping habits' }],
      issues: [{ id: 'sleep-i0', name: 'sleep quality' }, { id: 'sleep-i1', name: 'sleep duration' }, { id: 'sleep-i2', name: 'bedtime routines' }, { id: 'sleep-i3', name: 'students’ views on using social media before sleep' }],
      when: ['Before bedtime', 'During school hours', 'Throughout the day', 'At weekends'],
    },
    {
      id: 'relationships',
      name: 'Social media and relationships',
      factors: [{ id: 'relationships-f0', name: 'messaging in group chats' }, { id: 'relationships-f1', name: 'commenting on friends’ posts' }, { id: 'relationships-f2', name: 'scrolling without replying' }],
      issues: [{ id: 'relationships-i0', name: 'feeling included' }, { id: 'relationships-i1', name: 'time with friends in person' }, { id: 'relationships-i2', name: 'misunderstandings between friends' }],
      when: ['In a new class', 'At home in the evening', 'During holidays'],
    },
    {
      id: 'news',
      name: 'Social media and news',
      factors: [{ id: 'news-f0', name: 'getting news from social media' }, { id: 'news-f1', name: 'sharing news with friends' }, { id: 'news-f2', name: 'reading comments under news posts' }],
      issues: [{ id: 'news-i0', name: 'how people check whether news is true' }, { id: 'news-i1', name: 'trust in the information' }, { id: 'news-i2', name: 'interest in public issues' }],
      when: ['In their spare time each day', 'During big events', 'While doing school work'],
    },
    {
      id: 'self',
      name: 'Social media and self-expression',
      factors: [{ id: 'self-f0', name: 'posting photos of themselves' }, { id: 'self-f1', name: 'using a second account' }, { id: 'self-f2', name: 'sharing hobbies online' }],
      issues: [{ id: 'self-i0', name: 'self-confidence' }, { id: 'self-i1', name: 'feeling free to be themselves' }, { id: 'self-i2', name: 'worry about being judged' }],
      when: ['On their own page', 'In hobby groups', 'On special occasions'],
    },
    ],
  },
  {
    id: 'education',
    name: 'Education',
    about: 'Learning, chances to study and life at school.',
    directions: reuse('study-habits'),
  },
  {
    id: 'mental-health',
    name: 'Mental health',
    about: 'Well-being, stress and everyday experiences.',
    directions: [
    {
      id: 'stress',
      name: 'School stress',
      factors: [{ id: 'stress-f0', name: 'a heavy timetable of extra classes' }, { id: 'stress-f1', name: 'many tests close together' }, { id: 'stress-f2', name: 'being compared by grades' }],
      issues: [{ id: 'stress-i0', name: 'stress level' }, { id: 'stress-i1', name: 'sleep duration' }, { id: 'stress-i2', name: 'interest in going to school' }],
      when: ['In exam weeks', 'During the school year', 'At the start of term'],
    },
    {
      id: 'breaks',
      name: 'Rest and mood',
      factors: [{ id: 'breaks-f0', name: 'break time' }, { id: 'breaks-f1', name: 'doing exercise' }, { id: 'breaks-f2', name: 'time spent outdoors' }],
      issues: [{ id: 'breaks-i0', name: 'mood during the day' }, { id: 'breaks-i1', name: 'feeling tired' }, { id: 'breaks-i2', name: 'focus' }],
      when: ['On school days', 'At weekends', 'In the summer holiday'],
    },
    {
      id: 'support',
      name: 'Asking for help',
      factors: [{ id: 'support-f0', name: 'talking to friends when feeling low' }, { id: 'support-f1', name: 'the school counselling room' }, { id: 'support-f2', name: 'opening up online' }],
      issues: [{ id: 'support-i0', name: 'willingness to ask for help' }, { id: 'support-i1', name: 'feeling listened to' }, { id: 'support-i2', name: 'students’ views on it' }],
      when: ['When schoolwork feels stressful', 'When something happens in class', 'When something happens at home'],
    },
    ],
  },
  {
    id: 'environment',
    name: 'Environment',
    about: 'Environmental issues and behaviour, such as food waste.',
    directions: reuse('food-waste'),
  },
  {
    id: 'youth-culture',
    name: 'Youth culture',
    about: 'Trends, lifestyles and interests of young people.',
    directions: [
    {
      id: 'trends',
      name: 'Trends',
      factors: [{ id: 'trends-f0', name: 'following online trends' }, { id: 'trends-f1', name: 'buying trendy things' }, { id: 'trends-f2', name: 'following celebrities' }],
      issues: [{ id: 'trends-i0', name: 'money spent' }, { id: 'trends-i1', name: 'feeling part of a group' }, { id: 'trends-i2', name: 'self-confidence' }],
      when: ['Among friends', 'While shopping online', 'Around holidays'],
    },
    {
      id: 'reading',
      name: 'Reading and hobbies',
      factors: [{ id: 'reading-f0', name: 'reading habits' }, { id: 'reading-f1', name: 'joining a club' }, { id: 'reading-f2', name: 'teaching yourself a new skill' }],
      issues: [{ id: 'reading-i0', name: 'how free time is used' }, { id: 'reading-i1', name: 'interest in learning' }, { id: 'reading-i2', name: 'the number of new friends' }],
      when: ['After school', 'At weekends', 'In the summer holiday'],
    },
    {
      id: 'lifestyle',
      name: 'Lifestyles',
      factors: [{ id: 'lifestyle-f0', name: 'drinking milk tea' }, { id: 'lifestyle-f1', name: 'staying up late' }, { id: 'lifestyle-f2', name: 'playing sports' }],
      issues: [{ id: 'lifestyle-i0', name: 'feeling healthy' }, { id: 'lifestyle-i1', name: 'money spent' }, { id: 'lifestyle-i2', name: 'focus in class' }],
      when: ['On school days', 'At weekends', 'In exam weeks'],
    },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    about: 'How technology is used and experienced.',
    directions: [
    {
      id: 'ai',
      name: 'AI tools',
      factors: [{ id: 'ai-f0', name: 'using AI chatbots for homework' }, { id: 'ai-f1', name: 'using AI to find ideas' }, { id: 'ai-f2', name: 'using AI to learn a language' }],
      issues: [{ id: 'ai-i0', name: 'understanding of lessons' }, { id: 'ai-i1', name: 'time spent on homework' }, { id: 'ai-i2', name: 'students’ views on it' }],
      when: ['While doing homework', 'Before a test', 'During group work'],
    },
    {
      id: 'phones',
      name: 'Phones at school',
      factors: [{ id: 'phones-f0', name: 'a rule to put phones away in class' }, { id: 'phones-f1', name: 'using phones at break' }, { id: 'phones-f2', name: 'looking things up on a phone' }],
      issues: [{ id: 'phones-i0', name: 'focus' }, { id: 'phones-i1', name: 'time spent talking with friends' }, { id: 'phones-i2', name: 'students’ views on the rule' }],
      when: ['During lessons', 'At break time', 'On the way to school'],
    },
    {
      id: 'games',
      name: 'Video games',
      factors: [{ id: 'games-f0', name: 'daily time spent gaming' }, { id: 'games-f1', name: 'playing games with friends' }, { id: 'games-f2', name: 'gaming in the evening' }],
      issues: [{ id: 'games-i0', name: 'sleep duration' }, { id: 'games-i1', name: 'friendships' }, { id: 'games-i2', name: 'finishing homework' }],
      when: ['On school days', 'At weekends', 'Before bedtime'],
    },
    ],
  },
  {
    id: 'family',
    name: 'Family and relationships',
    about: 'Family life and relationships between people.',
    directions: [
    {
      id: 'talk',
      name: 'Family talk',
      factors: [{ id: 'talk-f0', name: 'eating meals together' }, { id: 'talk-f1', name: 'phone use when the family is together' }, { id: 'talk-f2', name: 'telling parents about school' }],
      issues: [{ id: 'talk-i0', name: 'feeling understood' }, { id: 'talk-i1', name: 'time spent talking' }, { id: 'talk-i2', name: 'how often arguments happen' }],
      when: ['At dinner', 'At weekends', 'In exam weeks'],
    },
    {
      id: 'expect',
      name: 'Parents’ expectations',
      factors: [{ id: 'expect-f0', name: 'expectations about grades' }, { id: 'expect-f1', name: 'parents checking homework' }, { id: 'expect-f2', name: 'choosing a field of study with parents' }],
      issues: [{ id: 'expect-i0', name: 'stress level' }, { id: 'expect-i1', name: 'motivation to study' }, { id: 'expect-i2', name: 'feeling trusted' }],
      when: ['Before exams', 'When grades come out', 'When choosing a school'],
    },
    {
      id: 'friends',
      name: 'Friendships',
      factors: [{ id: 'friends-f0', name: 'making friends in a new class' }, { id: 'friends-f1', name: 'studying in groups' }, { id: 'friends-f2', name: 'keeping in touch online' }],
      issues: [{ id: 'friends-i0', name: 'feeling included' }, { id: 'friends-i1', name: 'interest in going to school' }, { id: 'friends-i2', name: 'self-confidence' }],
      when: ['At the start of the year', 'At break time', 'After school'],
    },
    ],
  },
];

const tree: TreeData = {
  topics,
  who: [
    { id: 'middle', name: 'middle school students' },
    { id: 'high', name: 'high school students' },
    { id: 'university', name: 'university students' },
    { id: 'teens', name: 'teenagers in general', broad: true },
  ],
  when: ['During school hours', 'At home in the evening', 'Before bedtime', 'At weekends'],
  words: {
    own: 'your own topic',
    focus: 'This study looks at how {factor} is related to {what} among {who}',
    context: ' (context: {when})',
    parts: ['Population', 'Context', 'Specific issue'],
  },
};

const mission: Mission = {
  lesson: 'question-builder',
  tone: 'coral',
  art: 'tree',
  minutes: '10-15',
  real: false,
  note: 'The topics and branches here are only examples to practise with. They are not from any real study. Linh, Khôi and An are fictional characters.',
  stages: [
    {
      id: 'choose',
      name: 'Topic',
      title: 'What are you curious about?',
      say: { who: 'linh', text: 'Hi. Every research project starts with something you wonder about. Pick a topic. You do not need a question yet.' },
      blocks: [{ ...tree, type: 'tree', id: 'topic', title: 'Choose one topic', text: 'It can be something you noticed, lived through, or always wanted to understand.' }],
    },
    {
      id: 'explore',
      name: 'Directions',
      title: 'Let’s explore your topic',
      say: { who: 'khoi', text: 'A topic can lead in several directions. Each branch you choose narrows your topic. To change a choice, select an earlier branch.' },
      blocks: [{ ...tree, type: 'tree', id: 'path', title: 'Your topic tree' }],
    },
    {
      id: 'narrow',
      name: 'Focus',
      title: 'Make your research more specific',
      say: { who: 'an', text: 'You’ve chosen a direction. Before you write your question, decide who you want to study, what you want to find out and in what setting.' },
      blocks: [{ ...tree, type: 'tree', id: 'focus', title: 'Define your focus' }],
    },
    {
      id: 'write',
      name: 'Question',
      title: 'What is your research question?',
      say: { who: 'linh', text: 'Imagine telling someone about your idea. What is the one question you want the research to answer? Write a first draft. You can improve it later.' },
      blocks: [
        {
          ...tree,
          type: 'tree',
          id: 'question',
          title: 'Write, read the feedback, then revise',
          sample: {
            text: 'How is social media use before bedtime related to sleep quality among high school students?',
            why: 'It names a behaviour, something you can ask about, and a group of people. It is also open, so the results could turn out in different ways.',
          },
        },
      ],
    },
    {
      id: 'review',
      name: 'Review',
      title: 'Your first research question',
      say: { who: 'khoi', text: 'You went from something you wondered about to a much clearer question. Let’s look back at the whole path.' },
      blocks: [
        {
          ...tree,
          type: 'tree',
          id: 'check',
          title: 'What you made',
          self: [
            'My question is about one specific thing.',
            'The group I study is clearly named.',
            'My question is easy to understand.',
            'My question does not decide the answer beforehand.',
            'I could really investigate this question.',
          ],
        },
      ],
    },
  ],
  piece: {
    title: 'File: my research question',
    name: { of: 'topic/name' },
    rows: [
      { label: 'Final question', of: ['question'] },
      { label: 'First draft', of: ['question/first'] },
      { label: 'Drafts sent for feedback', of: ['question/history'] },
      { label: 'Original topic', of: ['topic'] },
      { label: 'Research direction', of: ['path/direction'] },
      { label: 'How you narrowed your topic', of: ['path'] },
      { label: 'Research focus', of: ['focus'] },
      { label: 'Population, context, issue', of: ['focus/parts'] },
      { label: 'I checked', of: ['check'] },
    ],
  },
  close: 'A good question makes clear what you want to find out and who you want to study. It leaves the answer open.',
};
export default mission;
