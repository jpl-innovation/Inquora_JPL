import type { Section } from './reading.ts';

export type { Note, Section } from './reading.ts';

export const lead =
  'You have a research question. Now you need sources that help you answer it. This lesson helps you judge how reliable a source is and how well it fits, and explain why you chose it for your research question.';
export const how = 'Each part has a lecture and a key note. After you read the lecture, cover the key note and try to answer its question yourself. You can also highlight the important ideas and come back to them when you practise.';

export const sections: Section[] = [
  {
    id: 'types',
    title: 'Three types of sources',
    notes: [
      {
        id: 'what', term: 'Research sources', vi: 'what your research is built on', ask: 'How many common types are there?',
        said: [
          'Research sources are materials that provide information, data or knowledge. You use them to:',
          [
            { text: 'Understand a problem.' },
            { text: 'Build an argument.' },
            { text: 'Support the conclusion of your research.' },
          ],
          'No type is always right, and no type is useless. Each one is good for a different job.',
        ],
        note: 'Three: academic, institutional and general sources.',
      },
      {
        id: 'academic', term: 'Academic sources', vi: 'research articles and specialised books', ask: 'When do you need academic sources?',
        said: [
          [
            { term: 'What they are', text: 'Research articles, papers in academic journals and specialised books.' },
            { term: 'Use them when', text: 'You need theories, earlier studies or published results.' },
            { term: 'Why they help', text: 'A research article usually presents its methods, results and references. That lets you judge what its conclusions are based on.' },
            { term: 'Where to look', text: 'Google Scholar is one place to start.' },
          ],
        ],
        note: 'When you need theories or research results.',
      },
      {
        id: 'institutional', term: 'Institutional sources', vi: 'from organisations', ask: 'Where do you find figures for a whole country?',
        said: [
          [
            { term: 'What they are', text: 'Reports, statistics and other materials published by organisations, research institutes or government agencies.' },
            { term: 'Use them when', text: 'You need statistics, a detailed report on a topic, or a sense of how big a problem is.' },
            { term: 'Examples', text: 'Reports from the World Bank, UNESCO or Vietnam’s National Statistics Office.' },
          ],
        ],
        note: 'In reports and statistics from organisations and government agencies.',
      },
      {
        id: 'general', term: 'General sources', vi: 'for everyone', ask: 'How can news and websites help?',
        said: [
          [
            { term: 'What they are', text: 'News, information websites and articles that explain things to the general public, such as a story on VnExpress.' },
            { term: 'Use them when', text: 'You want to get to know a problem, follow recent events and see different points of view.' },
            { term: 'Be careful', text: 'The quality of websites varies a lot. A news story may not be enough as academic evidence. If the story mentions a study, look for the original study and read it.' },
          ],
        ],
        note: 'They give you the background, but may not be enough as evidence.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'What makes a source reliable?',
    notes: [
      {
        id: 'credibility', term: 'Source credibility', vi: 'how far you can trust a source', ask: 'What do you check to judge a source?',
        said: [
          'Credibility means how far you can rely on the information in a source. You judge it by the author, the evidence, the publisher and any bias. A credible source has:',
          [
            { text: 'A clear basis.' },
            { text: 'Information you can check.' },
            { text: 'An author or organisation with the right expertise.' },
          ],
          'For example, a research article that explains its methods is usually better evidence than a blog with no author name.',
        ],
        note: 'Four things: author, evidence, publisher and bias.',
      },
      {
        id: 'author', term: 'Author', vi: 'the writer', ask: 'What if no author is named?',
        said: [
          [
            { text: 'Who is the writer, and where do they work?' },
            { text: 'Do they know this subject well?' },
            { text: 'Does their expertise match what they are writing about?' },
            { text: 'What else have they written about it?' },
          ],
        ],
        note: 'If no organisation is named either, be more careful.',
      },
      {
        id: 'evidence', term: 'Evidence', vi: 'what supports the claim', ask: 'What do you ask when you read “scientists have proven it”?',
        said: [
          [
            { text: 'Does the information come with data, studies or references?' },
            { text: 'Can you check that evidence yourself?' },
            { text: 'Is the evidence of good quality, and does it fit the point being made?' },
          ],
          'Having numbers or references is not enough. You still need to ask whether they are about the right problem, and whether the data was collected carefully.',
        ],
        note: 'Which study is it, and what did it find?',
      },
      {
        id: 'publication', term: 'Publisher', vi: 'who put it out', ask: 'Why check the publisher?',
        said: [
          [
            { text: 'Who is responsible for publishing it: a scientific journal, a government agency, a research organisation, a newspaper or a business?' },
            { text: 'Do they have a good reputation?' },
          ],
          'Many academic journals use peer review: experts in the same field assess the manuscript before it is published.',
        ],
        note: 'The more a publisher checks before publishing, the more reason you have to trust it.',
      },
      {
        id: 'bias', term: 'Bias', vi: 'leaning to one side', ask: 'If the writer has something to gain, are they wrong?',
        said: [
          [
            { text: 'What goals, interests or views does the writer or publisher have?' },
            { text: 'Could these affect which information they choose and how they present it?' },
          ],
          'For example, a shop that sells night lights may stress how badly people sleep, because that sells lights.',
        ],
        note: 'Not necessarily, but you should check another source.',
      },
    ],
  },
  {
    id: 'craap',
    title: 'The CRAAP Test: five questions for any source',
    notes: [
      {
        id: 'craap', term: 'The CRAAP Test', vi: '', ask: 'Does the CRAAP Test say if a source is right or wrong?',
        said: [
          'The CRAAP Test is a framework with five criteria. It helps you consider how reliable a source is and how well it fits. Each letter in the name is the first letter of one criterion:',
          [
            { term: 'Currency', text: 'Is the information recent enough for what you are looking into?' },
            { term: 'Relevance', text: 'Is the source about what you are looking into?' },
            { term: 'Authority', text: 'Who wrote it, and who published it?' },
            { term: 'Accuracy', text: 'Is there evidence you can check?' },
            { term: 'Purpose', text: 'What was it written for?' },
          ],
          'The four things you learned in part II (author, publisher, evidence and bias) are in the last three questions. The first two questions are new.',
          'The CRAAP Test was developed by Sarah Blakeslee and her colleagues at the Meriam Library, California State University, Chico.',
        ],
        note: 'No. It helps you explain why you use a source, and where you need to be careful.',
      },
      {
        id: 'currency', craap: true, ask: 'Do you always need the newest source?',
        said: [
          [
            { text: 'Check when the source was published.' },
            { text: 'Technology and medicine change quickly, so you often need recent sources.' },
            { text: 'Foundational theories and classic studies can still matter a lot.' },
            { text: 'If you study history, you will also need documents from that time.' },
          ],
          'How recent is recent enough also depends on your research question and on the kind of information you need.',
        ],
        note: 'No. Older sources can still be useful.',
      },
      {
        id: 'relevance', craap: true, ask: 'Can a very reliable source be the wrong one?',
        said: [
          [
            { text: 'Does it cover the same problem?' },
            { text: 'Is it about the same group of people?' },
            { text: 'Is it the same setting as in your question?' },
          ],
          'For example, a study of university students may not answer a question about high school students.',
        ],
        note: 'Yes, if it is about a different group of people or a different setting from your question.',
      },
      {
        id: 'authority', craap: true, ask: 'Is it enough that the writer is an expert?',
        said: [
          [
            { text: 'Look for the author’s name, where they work and their experience in the field.' },
            { text: 'If the author is an organisation, find out what it does.' },
          ],
          'For example, a heart doctor is not necessarily an expert on social media.',
        ],
        note: 'No. Their expertise should match the topic.',
      },
      {
        id: 'accuracy', craap: true, ask: 'How do you check a number in a text?',
        said: [
          [
            { text: 'Look for data, research methods and references.' },
            { text: 'Check whether the data is shown in full and supports the author’s conclusion.' },
            { text: 'Compare the information with another reliable source.' },
          ],
          'A source is less reliable when the writer makes claims without evidence, or uses numbers without saying where they come from.',
        ],
        note: 'Find out where it comes from, then compare it with the original document.',
      },
      {
        id: 'purpose', craap: true, ask: 'Why does the writer’s purpose matter?',
        said: [
          'A source may be written to inform, persuade, entertain or sell, and it can do several of these at once. Once you know the writer’s purpose, ask:',
          [
            { text: 'Which facts did they choose to serve that purpose?' },
            { text: 'Did they leave out anything important?' },
          ],
        ],
        note: 'It helps you see what they stress and what they may have left out.',
      },
    ],
  },
  {
    id: 'compare',
    title: 'Comparing two sources',
    notes: [
      {
        id: 'compare', term: 'Choosing your main evidence', vi: '', ask: 'How do you choose just one?',
        said: [
          'Judging sources is more than sorting them into “reliable” and “not reliable”. Every source has strengths and limits, so two sources can work well together:',
          [
            { term: 'A report from an organisation', text: 'May give you figures.' },
            { term: 'A research article', text: 'Explains in more detail how a study was done.' },
          ],
        ],
        note: 'Ask: which source is reliable enough and gives the information most directly related to my research question?',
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
    { id: 'relevance', a: 'Looks directly at how social media use before bedtime is related to sleep quality among 320 high school students', b: 'Talks about lifestyle habits in general, for example: “Ever since I put my phone away after 9 p.m., I have loved life so much more.”' },
    { id: 'authority', a: 'Written by researchers', b: 'Not clear what the author’s expertise is' },
    { id: 'accuracy', a: 'Collected its data with a questionnaire, explains how the students were chosen and lists its references', b: 'Says “anyone who gives up their phone will sleep well”, with no data or references' },
    { id: 'purpose', a: 'Presents research results', b: 'Shares personal experience' },
  ],
  end: 'Source A is the better choice for your main evidence, because it is directly about your research question and explains its methods and references. Even so, check who the study looked at and what its limitations are before you use its results. Source B shows you one person’s experience, but one experience is not enough for a scientific conclusion.',
};

export const summary = {
  title: 'Summary',
  points: [
    'Each type of source is good for a different job.',
    'A professional look does not guarantee that a source is reliable. Check the author, the evidence, the publisher and any bias that could affect the content.',
    'The CRAAP Test gives you five criteria to judge a source and explain your choice.',
    'A good source is reliable and also fits your research question.',
  ],
  end: 'Good research does not start with collecting lots of sources. It starts with choosing the right ones.',
};

export const recall: { ask: string; answer: string; at: Section['id'] }[] = [
  { at: 'types', ask: 'What are the three types of sources? What is each one good for?', answer: 'Academic sources: theories and research results. Institutional sources: figures and the bigger picture. General sources: background, events and points of view.' },
  { at: 'trust', ask: 'Which four things tell you whether a source is reliable?', answer: 'The author, the evidence, the publisher and any bias.' },
  { at: 'craap', ask: 'What do the five letters in CRAAP stand for?', answer: 'Currency, Relevance, Authority, Accuracy and Purpose.' },
  { at: 'craap', ask: 'Why can a reliable source still be wrong for your research?', answer: 'It may cover a different problem, a different group of people or a different setting from the one in your question.' },
  { at: 'compare', ask: 'When you have to choose between two sources, what do you ask?', answer: 'Which source is reliable enough and gives the information most directly related to my research question?' },
];
