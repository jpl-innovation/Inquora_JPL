import type { Item, Kind, LessonContent } from '../lesson-type.ts';
import { compare as viCompare, exampleRef as viRef } from './lesson.ts';

export { caseSource, sourcesVi } from './lesson.ts';

/** Made up. The same article as in The Source Detective. */
export const exampleRef = {
  ...viRef,
  title: 'Social media use before bedtime and sleep quality among high school students',
  place: 'Journal of School Sleep',
};
export const original = 'Many studies show that a lack of sleep among medical students leads to daytime sleepiness and has contributed to medical errors, road accidents and lower academic results.';
export const oldOriginal = 'When students get enough sleep, they concentrate better in class and remember lessons for longer. By contrast, too little sleep for several days in a row leaves them tired and makes it hard to keep up with lessons.';
export const findOriginal = 'For university students, sleep plays an important role in strengthening memory and learning.';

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
    { term: 'In-text citation', vi: 'Short note in the text', text: 'Put it right where you use someone else’s idea, with the author’s family name and the year. It has two forms (the source in this example is made up):', tone: 'yellow', samples: [
      { name: 'Parenthetical', text: 'Students who use social media more before bedtime tend to rate their sleep lower (Nguyễn & Trần, 2024).' },
      { name: 'Narrative', text: 'According to Nguyễn and Trần (2024), students who use social media more before bedtime tend to rate their sleep lower.' },
    ] },
    { term: 'Reference list', vi: 'List at the end', text: 'Put it at the end of your work, with enough detail for anyone to find the source. Every source cited in the text has one entry:', tone: 'green', samples: [{ name: 'Nguyễn & Trần, 2024', text: exampleRef }] },
  ],
  first: { label: 'Last time you wrote an assignment, how did you cite your sources?', hint: 'Write down what you really do, so you can compare at the end of the lesson (optional).', placeholder: 'For example: I pasted the link at the end of my work.', tips: ['What did you write: a link, a title, or nothing?'] },
  opening: {
    title: 'What academic citation is for, and how it works',
    lead: 'In academic writing, everyone builds on ideas from earlier research. That is expected, as long as the writer clearly acknowledges where those ideas come from.',
    parts: [
      {
        title: 'Two parts that always go together',
        said: [
          [
            { term: 'Citation', text: 'Acknowledges the source right where you use the information.' },
            { term: 'Referencing', text: 'Gives the full publication details at the end of your work.' },
          ],
        ],
        ask: 'How should the two parts match?',
        note: 'Every source cited in your text is in the reference list at the end, and the other way round.',
      },
      {
        title: 'Two ways to use another author’s idea',
        said: [
          [
            { term: 'Quotation', text: 'Copy the exact words of the source, put them in quotation marks and cite the source, with the page number if there is one. A quotation of 40 words or more goes in its own block, without quotation marks.' },
            { term: 'Paraphrasing', text: 'Present the author’s idea in your own words and sentence structure. You must still acknowledge the source.' },
          ],
        ],
        ask: 'Do you cite a source you have paraphrased?',
        note: 'Yes. You must cite the source even when you have paraphrased it in your own words.',
      },
      {
        title: 'How to paraphrase well',
        said: [
          'Replacing a few words with synonyms does not count as paraphrasing. Instead:',
          [
            { text: 'Read until you fully understand the original.' },
            { text: 'Close it.' },
            { text: 'Explain the idea naturally and clearly, the way you understand it.' },
          ],
        ],
        ask: 'Is changing a few words a paraphrase?',
        note: 'No. Understand it first, then write it your own way.',
      },
      {
        title: 'Plagiarism',
        said: [
          'Plagiarism is using any of these from someone else without proper acknowledgement:',
          [
            { text: 'Their words.' },
            { text: 'Their ideas.' },
            { text: 'Their research.' },
          ],
        ],
        ask: 'How do you avoid plagiarism?',
        note: 'Always cite the source when you use someone else’s words, ideas or information.',
      },
    ],
  },
  concepts: [
    { term: 'Citation', vi: 'crediting your source', said: ['Citation is the practice of acknowledging the original source of information, ideas, or arguments used in academic work.', 'It allows readers to identify where information comes from and verify the evidence supporting a discussion. Citation also recognises the intellectual contributions of other researchers.'], ask: 'Why do we cite?', note: 'To acknowledge sources, support arguments, and allow verification.' },
    { term: 'Citation vs. Referencing', vi: 'in the text, at the end', said: [
      [
        { term: 'Citation', text: 'Acknowledging a source within the body of a research paper.' },
        { term: 'Referencing', text: 'Providing the full publication details of that source so readers can locate it.' },
      ],
      'These two practices work together to maintain transparency in academic writing.',
    ], ask: 'How do the two differ?', note: 'Citation: acknowledgement in the text. Referencing: full source information.' },
    { term: 'In-text citation', vi: 'short note in text', said: ['An in-text citation appears directly in the sentence or paragraph where information from another source is used.', 'It generally includes the author’s surname and publication year in APA style. For example: (Smith, 2022). It helps readers connect an idea to its corresponding reference entry.'], ask: 'Where does an in-text citation go?', note: 'Directly within the text (Author, Year).' },
    { term: 'Reference list', vi: 'all your sources', said: [
      'A reference list appears at the end of an academic paper and provides the complete details of the sources cited in the text.',
      'Depending on the source type, information may include:',
      [
        { text: 'The author’s name.' },
        { text: 'The publication year.' },
        { text: 'The title.' },
        { text: 'The journal or publisher.' },
        { text: 'The DOI or URL when available.' },
      ],
    ], ask: 'Where can readers find the full source details?', note: 'In the reference list.' },
    { term: 'Direct quotation', vi: 'their exact words', said: [
      'A direct quotation reproduces the exact words of an original source.',
      [
        { term: 'Fewer than 40 words', text: 'Use quotation marks and cite the source, with the page number when there is one.' },
        { term: '40 words or more', text: 'Use a separate indented block without quotation marks, and still cite the source.' },
      ],
      'Direct quotations are useful when the original wording is particularly important, but excessive quotation can weaken the researcher’s own analysis.',
    ], ask: 'Are the original words reproduced exactly?', note: 'Then cite the source. Use quotation marks for fewer than 40 words, and a separate block for 40 words or more.' },
    { term: 'Paraphrasing', vi: 'in your own words', said: ['Paraphrasing means expressing another author’s idea using your own words and sentence structure while preserving the original meaning.', 'Effective paraphrasing requires understanding the original passage before rewriting it. Simply replacing a few words with synonyms is not sufficient. The original source must still be cited because the idea belongs to another author.'], ask: 'Is the idea rewritten in your own words?', note: 'Then it is a paraphrase, and you still cite the source.' },
    { term: 'Plagiarism', vi: 'taking without credit', said: [
      'Plagiarism occurs when someone presents another person’s words, ideas, or work as their own without appropriate acknowledgement.',
      'It may involve:',
      [
        { text: 'Copying text directly without quotation marks and a citation.' },
        { text: 'Paraphrasing without citation.' },
        { text: 'Using another person’s work without giving credit.' },
      ],
      'Proper citation and responsible paraphrasing help prevent plagiarism.',
    ], ask: 'What is plagiarism?', note: 'Using others’ work without proper acknowledgement.' },
    { term: 'APA 7th edition', vi: 'a set of rules', said: [
      'APA 7th edition is an academic referencing style commonly used in social sciences and other research fields. It establishes consistent rules for in-text citations and reference entries.',
      'There are two basic in-text citation formats:',
      [
        { term: 'Parenthetical citation', text: 'Puts the author’s surname and the year in parentheses, for example (Smith, 2022).' },
        { term: 'Narrative citation', text: 'Puts the author’s name in the sentence, for example: Smith (2022) argues that…' },
      ],
    ], ask: 'Which citation style is used in this lesson?', note: 'APA 7th edition.' },
    { term: 'Source information', vi: 'details to find it', said: [
      'Source information means the details you need for an accurate reference:',
      [
        { text: 'The author’s name.' },
        { text: 'The publication year.' },
        { text: 'The title.' },
        { text: 'The publisher or journal.' },
        { text: 'The DOI or URL when available.' },
      ],
      'Missing or incorrect information makes it harder for readers to locate the original source.',
    ], ask: 'What information should be recorded?', note: 'Author, year, title, publication details, DOI or URL.' },
  ],
  words: [
    { term: 'Author', vi: 'who wrote it', meaning: 'The writer. Sometimes it is a whole organisation.' },
    { term: 'Volume, Issue', vi: 'which journal copy', meaning: 'Many journals group the issues they publish each year into one volume. A volume usually contains several issues.' },
    { term: 'DOI', vi: 'an article’s code', meaning: 'A permanent identifier that helps you find an article even if its web address changes.' },
    { term: 'n.d.', vi: 'year not known', meaning: 'Short for “no date”, used when a source does not give a year.' },
  ],
  rubric: {
    completeness: { name: 'Source Details', meaning: 'How complete the source details are', tip: 'Open the original source and check each detail: author, year, title, publisher and link. Add whatever is missing.', levels: { 1: 'Many important publication details are missing, so readers cannot find the original.', 2: 'Some essential details are still missing, such as the year or the name of the journal or publisher.', 3: 'All the basic details are there in the right format, so readers can easily find the source.', 4: 'Every publication detail is complete and accurate, follows APA 7 and has been checked carefully against the original.' } },
    paraphrase: { name: 'Paraphrasing', meaning: 'Skill in putting ideas in your own words', tip: 'Read the original passage, cover it, then write the idea the way you would tell it to a friend. Compare it with the original afterwards.', levels: { 1: 'The words of the source are copied almost exactly, without quotation marks.', 2: 'Only a few words are swapped for synonyms, and the sentence structure of the original stays the same.', 3: 'The idea is expressed in your own words and sentence structure, and the original meaning is kept.', 4: 'The paraphrase keeps the exact meaning, reads naturally, fits your text and cites the source in full.' } },
    integrity: { name: 'Academic Integrity', meaning: 'Honesty with sources', tip: 'Go through your text one sentence at a time and ask: is this my idea, or does it come from a source? If it comes from a source, add the citation right there.', levels: { 1: 'It is not clear which arguments are yours and which ideas come from other sources.', 2: 'Sources are cited, but some places that use a source have no citation.', 3: 'Every idea from another source has an in-text citation.', 4: 'Every idea from another source has an in-text citation, and all of them match the reference list at the end.' } },
  },
  reflection: { label: 'Starting with your next assignment, how will you improve the way you cite sources?', hint: 'Write one specific action you can take while you are reading.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Acceptable', vi: 'follows the rules', meaning: 'Readers know whose idea and words these are.' },
  { id: 'no', name: 'Not acceptable yet', vi: 'needs changes', meaning: 'Readers may think the idea or words are yours.' },
];
export const compare: typeof viCompare = {
  source: viCompare.source,
  sourceVi: '',
  rows: [
    { ...viCompare.rows[0]!, vi: 'their exact words', textVi: '', why: 'Exact words, quotation marks and a source.' },
    { ...viCompare.rows[1]!, vi: 'in your own words', textVi: '', why: 'New words and sentence structure, the same meaning, and a source.' },
    { ...viCompare.rows[2]!, vi: 'not done correctly', textVi: '', why: 'No citation, even though it uses the original author’s idea.' },
  ],
};
export const caseSourceVi = '';
export const cases: Item[] = [
  { id: 'quote', text: '“Research with adults and children has shown that sleep plays a vital and complex role in multiple physiological systems” (Buckhalt, 2011, p. 59).', vi: '', answer: 'ok', why: 'This is a direct quotation: the exact words of the source, in quotation marks, with a full citation.' },
  { id: 'own', text: 'Adequate sleep is essential for maintaining various physiological functions in both young people and adults (Buckhalt, 2011).', vi: '', answer: 'ok', why: 'This is paraphrasing: the writer uses new words and a new sentence structure, keeps the main meaning and cites the source.' },
  { id: 'bare', text: 'Sleep is essential for maintaining various physiological functions in both young people and adults.', vi: '', answer: 'no', why: 'The words are new, but there is no citation. Readers would think the writer discovered this, so it is plagiarism.' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'No quotation marks', vi: '', meaning: 'Copies exact words without telling readers they are the author’s.' },
  { id: 'source', name: 'Source not cited', vi: '', meaning: 'Someone else’s idea with no author name and year.' },
  { id: 'few', name: 'Only a few words changed', vi: '', meaning: 'The sentence keeps the old structure and only swaps a few words.' },
  { id: 'info', name: 'Incomplete reference', vi: '', meaning: 'The line in the list lacks parts needed to find the source.' },
  { id: 'fine', name: 'No mistake', vi: '', meaning: 'The writer’s own words, with a clear source for the idea.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'For university students, sleep plays an important role in strengthening memory and learning (Trần et al., 2016, p. 262).', answer: 'quotes', why: 'This sentence copies the original word for word. Even with a citation and a page number, you need to put it in quotation marks, or write it in your own words.' },
  { id: 'b', text: 'At university, sleep is essential for holding on to new knowledge and studying well.', answer: 'source', why: 'It is written in the student’s own words, but the idea still belongs to the authors of the paper, so the source must be cited.' },
  { id: 'c', text: 'For university students, sleep plays a key part in improving memory and studying (Trần et al., 2016).', answer: 'few', why: 'The writer only swaps “an important role” for “a key part”, “strengthening” for “improving” and “learning” for “studying”, but keeps the structure of the original sentence.' },
  { id: 'd', text: 'Trần, N. T. Q., Kim, X. L., & Mai, T. T. T. Quality of sleep and its related factors among preventive medicine students at University of Medicine and Pharmacy of Ho Chi Minh City. Y Hoc TP. Ho Chi Minh.', answer: 'info', why: 'This reference is missing the publication year, volume, issue and page numbers (plus a DOI or link if there is one).' },
  { id: 'e', text: 'According to Trần et al. (2016), students remember what they learn and study better thanks to sleep.', answer: 'fine', why: 'The sentence is fully reworded, keeps the original meaning, and names the source within the sentence (narrative citation).' },
];
