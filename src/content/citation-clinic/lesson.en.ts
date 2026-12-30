import type { Item, Kind, LessonContent } from '../lesson-type.ts';
import { compare as viCompare, originalRef as viRef } from './lesson.ts';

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
    intro: 'Academic Citation & Referencing', concepts: 'How to cite correctly',
    simulation: 'Citation Builder', 'self-assessment': 'Score how you cite', reflection: 'Look back at how you cite', save: 'Save your citations',
  },
  tryIt: 'Can you tell the three apart?',
  lead: 'When you use information, ideas or arguments from someone else’s work, you need to name the source. Citing helps readers check the information and gives the author credit for their contribution.',
  goals: [
    'Explain why academic citation is necessary.',
    'Tell in-text citations and reference lists apart.',
    'Tell direct quotation and paraphrasing apart.',
    'Recognise plagiarism and common citation mistakes.',
    'Cite sources and build a reference list in APA 7th edition style.',
  ],
  parts: [
    { term: 'In-text citation', vi: 'Short note in the text', text: 'Put it right where you use someone else’s idea, with the author’s family name and the year. It has two forms:', tone: 'yellow', samples: [
      { name: 'Parenthetical', text: 'Enough sleep helps students remember lessons for longer (Nguyễn & Trần, 2024).' },
      { name: 'Narrative', text: 'According to Nguyễn and Trần (2024), enough sleep helps students remember lessons for longer.' },
    ] },
    { term: 'Reference list', vi: 'List at the end', text: 'Put it at the end of your work, with enough detail for anyone to find the source. Every source cited in the text has one entry:', tone: 'green', samples: [{ name: 'Nguyễn & Trần, 2024', text: originalRef }] },
  ],
  first: { label: 'Last time you wrote an assignment, how did you cite your sources?', hint: 'Write down what you really do, so you can compare at the end of the lesson (optional).', placeholder: 'For example: I pasted the link at the end of my work.', tips: ['What did you write: a link, a title, or nothing?'] },
  opening: {
    title: 'What academic citation is for, and how it works',
    text: [
      'In academic writing, everyone builds on ideas from earlier research. That is expected, as long as the writer clearly acknowledges where those ideas come from.',
      'This has two parts that always go together: citation, which acknowledges the source right where you use the information, and referencing, which gives the full publication details at the end of your work.',
      'There are two main ways to bring another author’s idea into your writing:',
      'Quotation: Copy the exact words of the source, put them in quotation marks and add a citation.',
      'Paraphrasing: Present the author’s idea in your own words and sentence structure. You must still acknowledge the source.',
      'Replacing a few words with synonyms does not count as paraphrasing. To paraphrase well, read until you fully understand the original, close it, then explain the idea naturally and clearly, the way you understand it.',
      'Using someone else’s words, ideas or research without proper acknowledgement is plagiarism.',
    ],
    points: [
      'Always cite the source when you use ideas or information from someone else’s research.',
      'You must cite the source even when you have paraphrased it in your own words.',
      'Make sure the citations in your text and the reference list at the end match each other.',
    ],
  },
  concepts: [
    { term: 'Citation', vi: 'crediting your source', text: 'Citation is the practice of acknowledging the original source of information, ideas, or arguments used in academic work.', more: 'It allows readers to identify where information comes from and verify the evidence supporting a discussion. Citation also recognises the intellectual contributions of other researchers.', ask: 'Why do we cite?', note: 'To acknowledge sources, support arguments, and allow verification.' },
    { term: 'Citation vs. Referencing', vi: 'in the text, at the end', text: 'Citation refers to acknowledging a source within the body of a research paper. Referencing refers to providing the full publication details of that source so readers can locate it.', more: 'These two practices work together to maintain transparency in academic writing.', ask: 'How do the two differ?', note: 'Citation: acknowledgement in the text. Referencing: full source information.' },
    { term: 'In-text citation', vi: 'short note in text', text: 'An in-text citation appears directly in the sentence or paragraph where information from another source is used.', more: 'It generally includes the author’s surname and publication year in APA style. For example: (Smith, 2022). It helps readers connect an idea to its corresponding reference entry.', ask: 'Where does an in-text citation go?', note: 'Directly within the text (Author, Year).' },
    { term: 'Reference list', vi: 'all your sources', text: 'A reference list appears at the end of an academic paper and provides the complete details of the sources cited in the text.', more: 'Depending on the source type, information may include the author’s name, publication year, title, journal or book, and DOI or URL when available.', ask: 'Where can readers find the full source details?', note: 'In the reference list.' },
    { term: 'Direct quotation', vi: 'their exact words', text: 'A direct quotation reproduces the exact words of an original source. Quotation marks are used for short quotations, and the source must be cited, with the page number when there is one.', more: 'Direct quotations are useful when the original wording is particularly important, but excessive quotation can weaken the researcher’s own analysis.', ask: 'Are the original words reproduced exactly?', note: 'Use quotation marks and cite the source.' },
    { term: 'Paraphrasing', vi: 'in your own words', text: 'Paraphrasing means expressing another author’s idea using your own words and sentence structure while preserving the original meaning.', more: 'Effective paraphrasing requires understanding the original passage before rewriting it. Simply replacing a few words with synonyms is not sufficient. The original source must still be cited because the idea belongs to another author.', ask: 'Is the idea rewritten in your own words?', note: 'Then it is a paraphrase, and you still cite the source.' },
    { term: 'Plagiarism', vi: 'taking without credit', text: 'Plagiarism occurs when someone presents another person’s words, ideas, or work as their own without appropriate acknowledgement.', more: 'It may involve copying text directly without quotation marks and a citation, paraphrasing without citation, or using another person’s work without giving credit. Proper citation and responsible paraphrasing help prevent plagiarism.', ask: 'What is plagiarism?', note: 'Using others’ work without proper acknowledgement.' },
    { term: 'APA 7th edition', vi: 'a set of rules', text: 'APA 7th edition is an academic referencing style commonly used in social sciences and other research fields. It establishes consistent rules for in-text citations and reference entries.', more: 'There are two basic in-text citation formats. A parenthetical citation puts the author’s surname and the year in parentheses: (Smith, 2022). A narrative citation puts the author’s name in the sentence: Smith (2022) argues that…', ask: 'Which citation style is used in this lesson?', note: 'APA 7th edition.' },
    { term: 'Source information', vi: 'details to find it', text: 'Source information means the details you need for an accurate reference: the author’s name, publication year, title, publication or journal information, and DOI or URL when available.', more: 'Missing or incorrect information makes it harder for readers to locate the original source.', ask: 'What information should be recorded?', note: 'Author, year, title, publication details, DOI or URL.' },
  ],
  words: [
    { term: 'Author', vi: 'who wrote it', meaning: 'The writer. Sometimes it is a whole organisation.' },
    { term: 'Volume, Issue', vi: 'which journal copy', meaning: 'Many journals group the issues they publish each year into one volume. A volume usually contains several issues.' },
    { term: 'DOI', vi: 'an article’s code', meaning: 'A permanent identifier that helps you find an article even if its web address changes.' },
    { term: 'n.d.', vi: 'year not known', meaning: 'Short for “no date”, used when a source does not give a year.' },
  ],
  rubric: {
    completeness: { name: 'Source Details', meaning: 'Are the source details complete', levels: { 1: 'My reference is missing several details, making the source hard to find.', 2: 'My source is missing an important part, such as the year or the publisher.', 3: 'My source has enough details for others to find it.', 4: 'My source has all the details, and I checked each part against the original.' } },
    paraphrase: { name: 'Paraphrasing', meaning: 'Saying it in your own words', levels: { 1: 'I copied almost word for word.', 2: 'I changed a few words, but the sentence structure is the same.', 3: 'I wrote with my own words and sentence structure, and kept the meaning.', 4: 'I kept the meaning, cited the source, and the sentence fits my work.' } },
    integrity: { name: 'Academic Integrity', meaning: 'Being honest with sources', levels: { 1: 'Readers cannot tell which ideas are mine.', 2: 'I cited my sources in some places but missed a few others.', 3: 'Every borrowed idea has an in-text citation.', 4: 'Every borrowed idea is cited, and the in-text citations match the reference list.' } },
  },
  reflection: { label: 'Starting with your next assignment, how will you improve the way you cite sources?', hint: 'Write one specific action you can take while you are reading.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Correct', vi: 'safe to use', meaning: 'Readers know whose idea and words these are.' },
  { id: 'no', name: 'Not quite right', vi: 'needs fixing', meaning: 'Readers may think the idea or words are yours.' },
];
export const compare: typeof viCompare = {
  source: viCompare.source,
  rows: [
    { ...viCompare.rows[0]!, vi: 'their exact words', why: 'Exact words, quotation marks and a source.' },
    { ...viCompare.rows[1]!, vi: 'in your own words', why: 'New words and sentence structure, the same meaning, and a source.' },
    { ...viCompare.rows[2]!, vi: 'not done correctly', why: 'No citation, even though it uses the original author’s idea.' },
  ],
};
export const cases: Item[] = [
  { id: 'bare', text: 'Being active makes teenagers less stressed and happier.', answer: 'no', why: 'The sentence is rewritten, but the idea is still Lee’s and there is no source.' },
  { id: 'quote', text: '“Regular exercise helps teenagers manage stress and improves their mood” (Lee, 2021, p. 12).', answer: 'ok', why: 'This is a direct quotation: exact words, quotation marks and a source.' },
  { id: 'own', text: 'Teenagers who stay active often cope better with pressure and feel more positive (Lee, 2021).', answer: 'ok', why: 'This is paraphrasing: new words and sentence structure, the same meaning, and a source.' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'No quotation marks', vi: '', meaning: 'Copies exact words without telling readers they are the author’s.' },
  { id: 'source', name: 'Source not cited', vi: '', meaning: 'Someone else’s idea with no author name and year.' },
  { id: 'few', name: 'Only a few words changed', vi: '', meaning: 'The sentence keeps the old structure and only swaps a few words.' },
  { id: 'info', name: 'Incomplete reference', vi: '', meaning: 'The line in the list lacks parts needed to find the source.' },
  { id: 'fine', name: 'No mistake', vi: '', meaning: 'The writer’s own words, with a clear source for the idea.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'When students get enough sleep, they concentrate better in class and remember lessons for longer (Nguyễn & Trần, 2024).', answer: 'quotes', why: 'This sentence copies the original word for word. Even with a citation, you need to put it in quotation marks or write it in your own words.' },
  { id: 'b', text: 'If you sleep well, it is easier to pay attention to your teacher and to remember what you learned.', answer: 'source', why: 'It is written in the student’s own words, but the idea still belongs to Nguyễn and Trần, so the source must be cited.' },
  { id: 'c', text: 'When students get enough sleep, they focus better in class and remember lessons longer (Nguyễn & Trần, 2024).', answer: 'few', why: 'The writer only swaps “concentrate” for “focus” and drops “for”, but keeps the structure of the original sentence.' },
  { id: 'd', text: 'Nguyễn, M. A., & Trần, T. H. Students’ sleep. Journal of School Sleep.', answer: 'info', why: 'This reference is missing necessary details, such as the publication year, volume and issue, page numbers, or a link or DOI.' },
  { id: 'e', text: 'According to Nguyễn and Trần (2024), memory and keeping pace in class both start with well-rested nights.', answer: 'fine', why: 'The sentence is fully reworded, keeps the original meaning, and names the source within the sentence (narrative citation).' },
];
