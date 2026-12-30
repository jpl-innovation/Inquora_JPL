import type { Section } from './reading.ts';

export type { Note, Section } from './reading.ts';

export const lead =
  'You have a research question. Now you need sources that help you answer it. This lesson shows you how to spot a source you can rely on, and how to explain why you chose it.';
export const how = 'Each part starts with a question. After you read the explanation, cover it up and try to answer the question yourself.';

export const sections: Section[] = [
  {
    id: 'types',
    title: 'Three types of sources',
    notes: [
      {
        id: 'what', ask: 'What are research sources?', term: 'Research sources', vi: 'what your research is built on',
        text: [
          'Research sources are materials that give you information, data or knowledge for your research. You use them to understand a problem, build an argument and support your conclusion.',
          'There are three common types: academic, institutional and general sources. No type is always right, and no type is useless. Each one is good for a different job.',
        ],
      },
      {
        id: 'academic', ask: 'When do you need academic sources?', term: 'Academic sources', vi: 'research articles and specialised books',
        text: [
          'Academic sources include research articles, academic journals and specialised books. A research article usually explains how the study was done and which sources it builds on, so readers can check it. Specialised books often explain a topic more fully.',
          'Look here when you need theories, earlier studies or published results. Google Scholar is one place to start searching.',
        ],
      },
      {
        id: 'institutional', ask: 'Where do you find figures for a whole country?', term: 'Institutional sources', vi: 'from organisations',
        text: [
          'Institutional sources include reports, statistics and other materials published by organisations, research institutes or government agencies. Examples are reports from the World Bank, UNESCO or Vietnam’s National Statistics Office.',
          'They are useful when you need statistics, a detailed report on a topic, or a sense of how big a problem is.',
        ],
      },
      {
        id: 'general', ask: 'How can news and websites help?', term: 'General sources', vi: 'for everyone',
        text: [
          'General sources include news, information websites and articles written for the public, such as a story on VnExpress. They help you get to know a problem, follow recent events and see different points of view.',
          'The quality of websites varies a lot. A news story can help you understand the background, but it may not be enough as academic evidence. If the story mentions a study, look for the original study and read it.',
        ],
      },
    ],
  },
  {
    id: 'trust',
    title: 'What makes a source reliable?',
    notes: [
      {
        id: 'credibility', ask: 'What is source credibility?', term: 'Source credibility', vi: 'how far you can trust a source',
        text: [
          'Credibility means how much you can rely on the information in a source. A credible source has a clear basis, information you can check, and an author or organisation with the right expertise.',
          'For example, a research article that explains its methods is usually better evidence than a blog with no author name. To judge a source, look at the four things below.',
        ],
      },
      {
        id: 'author', ask: 'Who wrote it?', term: 'Author', vi: 'the writer',
        text: ['Who is the writer? Do they know this subject well? Look at where they work and what else they have written about it. If no author or organisation is named, be more careful.'],
      },
      {
        id: 'evidence', ask: 'Where is the evidence?', term: 'Evidence', vi: 'what supports the claim',
        text: ['Does the information come with data, studies or references? Can you check that evidence yourself? If the writer only says “scientists have proven it”, ask: which study do they mean, and what did it find?'],
      },
      {
        id: 'publication', ask: 'Who published it?', term: 'Publisher', vi: 'who put it out',
        text: ['Who put it out: a scientific journal, a government agency, a newspaper or a shop? Do they have a good reputation? Many scientific journals ask experts in the same field to read and comment on an article before publishing it. This is called peer review.'],
      },
      {
        id: 'bias', ask: 'Does the writer have something to gain?', term: 'Bias', vi: 'leaning to one side',
        text: ['Does the writer have a goal or an interest that affects how they present things? A shop that sells night lights may stress how badly people sleep, because that sells lights. That does not mean it is wrong, but you should check another source.'],
      },
    ],
  },
  {
    id: 'craap',
    title: 'The CRAAP Test: five questions for any source',
    notes: [
      {
        id: 'craap', ask: 'What is the CRAAP Test for?',
        text: [
          'The CRAAP Test is a way to judge a source on five criteria. CRAAP stands for Currency, Relevance, Authority, Accuracy and Purpose. It was created by Sarah Blakeslee at the Meriam Library, California State University, Chico.',
          'The CRAAP Test is not a formula that tells you whether a source is right or wrong. It helps you explain why you use a source, and where you need to be careful.',
          'The four things in the last part all belong to the CRAAP Test: the author and the publisher are part of Authority, evidence is part of Accuracy, and bias is part of Purpose. The CRAAP Test adds two questions: is the information still current, and is it relevant to your question?',
        ],
      },
      {
        id: 'currency', craap: true,
        text: [
          'Check when the source was published. Fields like technology and medicine change quickly, so you often need recent sources.',
          'Older sources can still be useful. Foundational theories and classic studies can still matter a lot. If you study history, you will also need documents from that time.',
        ],
      },
      {
        id: 'relevance', craap: true,
        text: ['Does it cover the same problem, the same group of people and the same setting as your question? A very reliable source can still be the wrong one. For example, a study of university students may not answer a question about high school students.'],
      },
      {
        id: 'authority', craap: true,
        text: ['Look for the author’s name, where they work and their experience in the field. Their expertise should match the topic: a heart doctor is not necessarily an expert on social media. If the author is an organisation, find out what it does.'],
      },
      {
        id: 'accuracy', craap: true,
        text: ['Look for data, research methods and references. Then compare the information with another reliable source. A source is less reliable when the writer makes claims without evidence, or uses numbers without saying where they come from.'],
      },
      {
        id: 'purpose', craap: true,
        text: ['A source may be written to inform, persuade, entertain or sell. Once you know the writer’s purpose, look at which facts they chose to persuade you, and whether they left out anything important.'],
      },
    ],
  },
  {
    id: 'compare',
    title: 'Comparing two sources',
    notes: [
      {
        id: 'compare', ask: 'If both sources are useful, which one do you choose?',
        text: [
          'Judging sources is more than sorting them into “reliable” and “not reliable”. Every source has strengths and limits. A report from an organisation may give you figures, while a research article explains in more detail how a study was done. Two sources like these work well together.',
          'When you have to pick one as your main evidence, ask: which source is reliable and also closest to my research question?',
        ],
      },
    ],
  },
];

export const example = {
  title: 'Example: the CRAAP Test on two sources',
  lead: 'You are looking into how social media use and sleep quality are related. These two sources are made up.',
  head: ['Criterion', 'Source A: research article', 'Source B: personal blog'],
  rows: [
    { id: 'currency', a: 'Published recently', b: 'Published many years ago' },
    { id: 'relevance', a: 'Looks directly at how social media and sleep are related', b: 'Talks about lifestyle habits in general' },
    { id: 'authority', a: 'Written by researchers', b: 'Not clear what the author’s expertise is' },
    { id: 'accuracy', a: 'Explains its methods and lists its references', b: 'Makes claims without clear evidence' },
    { id: 'purpose', a: 'Presents research results', b: 'Shares personal experience' },
  ],
  end: 'Choose Source A as your main evidence, because the study deals directly with the topic and explains its methods. Source B shows you one person’s experience, but one experience is not enough for a scientific conclusion.',
};

export const summary = {
  title: 'Summary',
  points: [
    'Each type of source is good for a different job.',
    'A professional look does not mean a source is reliable. Check the author, the evidence, the publisher and any bias.',
    'The CRAAP Test gives you five questions to judge a source and explain your choice.',
    'A good source is reliable and also fits your research question.',
  ],
  end: 'Good research does not start with collecting lots of sources. It starts with choosing the right ones.',
};

export const recall: { ask: string; answer: string; at: Section['id'] }[] = [
  { at: 'types', ask: 'What are the three types of sources? What is each one good for?', answer: 'Academic sources: theories and research results. Institutional sources: figures and the bigger picture. General sources: background, events and points of view.' },
  { at: 'trust', ask: 'Which four things tell you whether a source is reliable?', answer: 'The author, the evidence, the publisher and any bias.' },
  { at: 'craap', ask: 'What do the five letters in CRAAP stand for?', answer: 'Currency, Relevance, Authority, Accuracy and Purpose.' },
  { at: 'craap', ask: 'Why can a reliable source still be wrong for your research?', answer: 'It may cover a different problem, a different group of people or a different setting from the one in your question.' },
  { at: 'compare', ask: 'When you have to choose between two sources, what do you ask?', answer: 'Which source is reliable and also closest to my research question?' },
];
