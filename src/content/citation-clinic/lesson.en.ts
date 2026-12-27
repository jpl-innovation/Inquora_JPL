import type { Item, Kind, LessonContent } from '../lesson-type.ts';
import { originalRef as viRef } from './lesson.ts';

export { caseSource } from './lesson.ts';

/** Made up for practice. The same article as in The Source Detective. */
export const original = 'When students get enough sleep, they concentrate better in class and remember lessons for longer. By contrast, too little sleep for several days in a row leaves them tired and makes it hard to keep up with lessons.';
export const originalRef = {
  ...viRef,
  title: 'Social media use before bedtime and sleep quality among high school students',
  place: 'Journal of School Sleep',
};

export const lesson: LessonContent = {
  titles: {
    intro: 'Borrow an idea, cite the source', video: 'Why cite at all?', concepts: 'Nine ideas to know', 'case-study': 'Three ways to use one sentence',
    simulation: 'Citation Builder', 'self-assessment': 'Score how you cite', reflection: 'Look back at how you cite', save: 'Keep your citations',
  },
  lead: 'Citing helps readers check what you write, and gives credit to the person who did the work.',
  goals: ['explain why citing is needed', 'tell an in-text citation and a reference list apart', 'paraphrase a passage in your own words', 'spot plagiarism and common citation mistakes', 'write sources in APA 7th edition'],
  parts: [
    { term: 'In-text citation', vi: 'short note in text', text: 'Put it right where you use someone else’s idea. It is short: family name and year. For example: (Nguyễn & Trần, 2024).', tone: 'yellow' },
    { term: 'Reference list', vi: 'list at the end', text: 'Put it at the end of your work. It is full: author, year, title, where it was published, link, so anyone can find it again.', tone: 'green' },
  ],
  first: { label: 'Last time you did some work, how did you cite your sources?', hint: 'Just be honest. You will compare at the end. You can skip this.', placeholder: 'For example: I pasted the link at the end of my work.', tips: ['What did you write: a link, a title, or nothing?'] },
  video: {
    recorded: null,
    transcript: [
      'Hello. When you write, almost everyone uses other people’s ideas. That is completely normal, as long as you say whose idea it is.',
      'Citation means crediting a source inside your work. Referencing means giving the source’s full details at the end. The two always go together.',
      'You have two ways to use someone’s idea. Quotation: copy the exact words, put them in quotation marks, and cite the source. Paraphrasing: write it again in your own words, and still cite the source.',
      'Changing a few words for similar ones is not paraphrasing yet. Read until you understand, close the source, then write it the way you would tell a friend.',
      'Using someone else’s words, ideas or work as your own is called plagiarism.',
      'In the Simulation step, you will build an APA 7 citation, rewrite a passage, and then find mistakes.',
    ],
    keyPoints: ['When you use someone’s idea, always cite it.', 'Your own words still need a citation.', 'The in-text notes and the list at the end must match.'],
  },
  concepts: [
    { term: 'Citation', vi: 'saying where from', text: 'Saying where you got information, an idea or an argument. Readers then know which ideas are yours and which are someone else’s, and can check them.', note: 'Give credit, get support, and let readers check.' },
    { term: 'Citation, Referencing', vi: 'in the text, at the end', text: 'A citation sits inside your writing. Referencing gives the full details of a source so readers can find it.', note: 'Short in the text, full at the end.' },
    { term: 'In-text citation', vi: 'short note in text', text: 'It sits right in the sentence or paragraph that uses the information. APA gives the author’s family name and the year of publication.', example: '(Smith, 2022)', note: 'Right where you use the idea.' },
    { term: 'Reference list', vi: 'all your sources', text: 'It comes at the end of your work, in alphabetical order. Every source cited in the text is in it.', note: 'Readers find the full source here.' },
    { term: 'Direct quotation', vi: 'their exact words', text: 'Copy every word exactly, put it in quotation marks and cite the source. Use it only when the original wording really matters.', note: 'Exact words need quotation marks.' },
    { term: 'Paraphrasing', vi: 'in your own words', text: 'Saying the author’s idea again with your own words and sentence structure, keeping the meaning. You still cite it, because the idea belongs to someone else.', note: 'Your words, the author’s idea.' },
    { term: 'Plagiarism', vi: 'taking without credit', text: 'Using someone else’s words, ideas or work as your own. Copying without quotation marks and paraphrasing without a citation are both plagiarism.', note: 'Using without giving credit.' },
    { term: 'APA 7th edition', vi: 'a set of rules', text: 'A style often used in social science. It has two in-text forms: parenthetical puts everything in brackets, narrative puts the author’s name in the sentence.', example: '(Smith, 2022) or Smith (2022) argues that…', note: 'This lesson uses APA 7.' },
    { term: 'Source information', vi: 'details to find it', text: 'Write it down while you read: author, year, title, publisher, DOI or link. If one part is missing, readers will find it hard to trace.', note: 'Author, year, title, publisher, link.' },
  ],
  words: [
    { term: 'Author', vi: 'who wrote it', meaning: 'The writer. Sometimes it is a whole organisation.' },
    { term: 'Volume, Issue', vi: 'which journal copy', meaning: 'A journal has one volume each year, and each volume has several issues.' },
    { term: 'DOI', vi: 'an article’s code', meaning: 'A link that never changes and always leads to that same article.' },
    { term: 'n.d.', vi: 'year not known', meaning: 'Short for “no date”, used when a source does not give a year.' },
  ],
  rubric: {
    completeness: { name: 'Source Details', meaning: 'Are the source details complete', levels: { 1: 'My source is missing many parts and is hard to find again.', 2: 'My source is missing an important part, such as the year or the publisher.', 3: 'My source has enough details for others to find it.', 4: 'My source has all the details, and I checked each part against the original.' } },
    paraphrase: { name: 'Paraphrasing', meaning: 'Saying it in your own words', levels: { 1: 'I copied almost word for word.', 2: 'I changed a few words, but the sentence structure is the same.', 3: 'I wrote with my own words and sentence structure, and kept the meaning.', 4: 'I kept the meaning, cited the source, and the sentence fits my work.' } },
    integrity: { name: 'Academic Integrity', meaning: 'Being honest with sources', levels: { 1: 'Readers cannot tell which ideas are mine.', 2: 'I cited sources, but missed some places.', 3: 'Every borrowed idea has an in-text citation.', 4: 'Every borrowed idea has a source, and the text matches the list at the end.' } },
  },
  reflection: { label: 'From your next task on, how will you cite differently?', hint: 'Write one clear thing you can do while you are reading.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Correct', vi: 'safe to use', meaning: 'Readers know whose idea and words these are.' },
  { id: 'no', name: 'Not correct yet', vi: 'needs fixing', meaning: 'Readers may think the idea or words are yours.' },
];
export const cases: Item[] = [
  { id: 'quote', text: '“Sleep plays an important role in students’ cognitive functioning and academic performance” (Smith, 2022).', answer: 'ok', why: 'This is a direct quotation: exact words, quotation marks and a source.' },
  { id: 'own', text: 'Adequate sleep contributes to students’ ability to process information and perform academically (Smith, 2022).', answer: 'ok', why: 'This is paraphrasing: new words and sentence structure, the same meaning, and a source.' },
  { id: 'bare', text: 'Sleep is important for students’ thinking and school results.', answer: 'no', why: 'The sentence is rewritten, but the idea is still Smith’s and there is no source.' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'No quotation marks', vi: '', meaning: 'Copies exact words without telling readers they are the author’s.' },
  { id: 'source', name: 'No source', vi: '', meaning: 'Someone else’s idea with no author name and year.' },
  { id: 'few', name: 'Only a few words changed', vi: '', meaning: 'The sentence keeps the old structure and only swaps a few words.' },
  { id: 'info', name: 'Source details missing', vi: '', meaning: 'The line in the list lacks parts needed to find the source.' },
  { id: 'fine', name: 'No mistake', vi: '', meaning: 'The writer’s own words, with a clear source for the idea.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'When students get enough sleep, they concentrate better in class and remember lessons for longer (Nguyễn & Trần, 2024).', answer: 'quotes', why: 'The sentence is the same as the original, word for word. It has a source, but it needs quotation marks, or a rewrite.' },
  { id: 'b', text: 'If you sleep well, it is easier to pay attention to your teacher and to remember what you learned.', answer: 'source', why: 'The words are the writer’s, but the idea is Nguyễn and Trần’s, so it still needs a source.' },
  { id: 'c', text: 'When students get enough sleep, they focus better in class and remember lessons longer (Nguyễn & Trần, 2024).', answer: 'few', why: 'It only swaps “concentrate” for “focus” and drops “for”. The sentence structure is still the authors’.' },
  { id: 'd', text: 'Nguyễn, M. A., & Trần, T. H. Students’ sleep. Journal of School Sleep.', answer: 'info', why: 'This line is missing the year of publication, the volume and the page numbers.' },
  { id: 'e', text: 'According to Nguyễn and Trần (2024), memory and keeping pace in class both start with well-rested nights.', answer: 'fine', why: 'A completely new sentence with the same meaning, and it has a narrative citation.' },
];
