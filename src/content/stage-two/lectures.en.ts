import type { PosterStep, ReportStep } from '../../lib/types.ts';
import type { Lecture } from './lectures.ts';

export const lectures: Record<ReportStep | PosterStep, Lecture> = {
  'read-report': {
    code: 'A1',
    title: 'Explore a Real Research Report',
    vi: 'How a sample research report is built',
    lead: 'Before you start writing a research report, learn the standard structure of a scientific report and what each part does.',
    keep: [
      'A standard research report has several parts, and each part answers its own question.',
      'Results presents the findings objectively, while Discussion analyses them and explains what they mean.',
      'A good scientific report always states the limitations of the study clearly.',
    ],
    goals: [
      'Explain what a research report is and why it needs a clear structure.',
      'Identify the role of each part of a research report.',
      'Read a report in a planned order and see how the parts connect.',
    ],
    parts: [
      {
        title: 'What is a research report?',
        blocks: [
          { p: 'A Research Report is a document that presents the whole research process and its results in an organised way. It explains the problem, what people already know about it, how the researchers carried out the study, what they found and what the findings mean.' },
          { p: 'A report needs a consistent structure so readers can follow your argument, check how you did the research and judge how much they can trust your conclusions.' },
          { key: 'A research report covers four things: the Question (what did you study?), the Method (how did you study it?), the Evidence (what did you find?) and the Conclusion (what does it mean?).' },
        ],
      },
      {
        title: 'The structure and role of each part',
        blocks: [
          {
            table: [
              ['Part', 'Question this part answers', 'Main content'],
              [
                'Title & Abstract',
                'What is this study about?',
                'The title of the study and a short summary (usually 150 to 250 words) covering the problem, methods, main findings and conclusion.',
              ],
              ['Introduction', 'Why is this problem worth studying?', 'The background, the problem, the research question and the aims of the study.'],
              [
                'Literature Review',
                'What do others already know? What is still missing?',
                'A summary that brings together earlier studies, key concepts and the research gap.',
              ],
              [
                'Methodology',
                'How did the researchers carry out the study?',
                'Who or what they studied, how they chose the sample, what tools they used to collect data, the steps they followed and how they handled ethical issues.',
              ],
              ['Results', 'What do the data show?', 'An objective account of the findings using text, tables and charts.'],
              [
                'Discussion',
                'What do the findings mean?',
                'An explanation of the findings, how they compare with earlier studies, the limits of the study and what the findings may mean in practice.',
              ],
              [
                'Conclusion',
                'What is the final answer?',
                'An answer to the research question, a summary of what the study adds and suggestions for future research.',
              ],
              ['References', 'Where did the information come from?', 'A list of all the sources cited in the report, using one consistent style.'],
            ],
          },
          { remember: 'Different fields and journals may use different names for the parts or divide the report in different ways. For example, the Literature Review is often part of the Introduction, or the Results and Discussion appear together. What matters is that the report still does everything listed above. The Abstract comes first in the report, but researchers usually write it last.' },
        ],
      },
      {
        title: 'How to read a research report',
        blocks: [
          { p: 'You do not need to read every line from start to finish the first time you read a report. Try this approach:' },
          {
            steps: [
              { text: 'Read the Title and Abstract to find out what the study is about and whether it is worth reading further.' },
              { text: 'Find the research question in the Introduction.' },
              { text: 'Read the Methodology to understand how the researchers collected the data.' },
              { text: 'Look at the Results (tables and charts) before you read the researchers’ explanation so you can form your own ideas about what the results show.' },
              { text: 'Read the Discussion and Conclusion. Pay special attention to the limitations of the study.' },
            ],
          },
          { term: 'The golden thread', p: 'In a good report, all the parts fit together:' },
          {
            list: [
              { text: 'The Conclusion must answer the research question.' },
              { text: 'The Methodology must be suitable for answering the research question.' },
              { text: 'The Results must come from data collected as described in the Methodology.' },
              { text: 'The Discussion and Conclusion must only make claims that the data support.' },
            ],
          },
          { key: 'As you read, always ask yourself: Is this method suitable for answering this question? Do the data support the conclusion?' },
        ],
      },
    ],
    practice: {
      lead: 'Read the sample report below, or choose an open access study on a topic that interests you if you assessed it using the CRAAP Test in Stage 1. Complete the Report Analysis Sheet:',
      steps: [
        'Summarise each part of the report in 1 to 2 sentences and write down its role.',
        'Answer these questions: What is the research question? What method did the researchers use? Do the data support the conclusion? Why or why not?',
        'Write down one thing you want to use in your own report and one thing you want to do better.',
      ],
      product: ['Report Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Know the structure', text: 'Each part of the report has its own role in answering the research question.' },
      { term: 'Read strategically', text: 'Choose the order you read the parts in for a reason, instead of simply reading from start to finish.' },
      { term: 'Follow the golden thread', text: 'The question, methods, results and conclusion must fit together.' },
    ],
    end: 'Learning to write a good report starts with reading a good report with a clear purpose.',
  },
  ask: {
    code: 'A2',
    title: 'Develop Your Research Question',
    vi: 'From a broad topic to a clear question',
    sheet: 'Research Question Sheet',
    goals: [
      'Explain the difference between a topic, a research problem and a research question.',
      'Narrow a broad topic down to something specific you can study.',
      'Write and assess a clear research question that you can realistically answer.',
    ],
    parts: [
      {
        title: 'From a topic to a research question',
        blocks: [
          { p: 'A Research Question (RQ) is the main question your whole study aims to answer. It guides every decision you make about which sources to use, which methods to choose and how to analyse your data.' },
          { p: 'You cannot start with a topic as broad as “social media” or “education”. Narrow it down step by step using these four questions:' },
          {
            table: [
              ['What to narrow down', 'Guiding question', 'Example'],
              ['Group', 'Who will you study?', 'Grade 10 students'],
              ['Setting / scope', 'Where will you do the study? In what kind of setting?', 'One high school'],
              ['Aspect', 'What will you focus on?', 'How well students concentrate when studying on their own'],
              ['Variable / factor', 'Which factor will you look at?', 'Time spent on social media each day'],
            ],
          },
          {
            term: 'Example',
            p: 'Narrowing down the topic “social media”:',
            list: [
              { term: 'First topic', text: '“Social media”.' },
              { term: 'Narrower', text: '“Social media and students”.' },
              { term: 'More specific', text: '“Time spent on social media and how Grade 10 students study on their own”.' },
              { term: 'Research question', text: '“At one high school, how is the time Grade 10 students spend on social media each day related to how well they concentrate when studying on their own?”' },
            ],
          },
          { key: 'Your topic tells readers which area interests you. Your research question tells them what you want to find out, who you will study and what the limits of your study are.' },
        ],
      },
      {
        title: 'What makes a good research question?',
        blocks: [
          { p: 'Check your question against these five criteria:' },
          {
            table: [
              ['Criterion', 'Questions to ask yourself'],
              ['Clear', 'Will readers understand exactly what you mean without any extra explanation? Can you define the key concepts?'],
              ['Focused', 'Is the question narrow enough to answer within the time and scope of your project?'],
              ['Researchable', 'Can you answer it using data and evidence instead of personal opinions alone?'],
              ['Feasible', 'Do you have enough time and resources to collect the data? Can you reach the people you need to study?'],
              ['Relevant & Ethical', 'Will the answer be useful to readers or the community? Can you carry out the study without harming participants?'],
            ],
          },
          {
            p: 'Three common types of research questions:',
            list: [
              { term: 'Description', text: '“What is … like?”, “To what extent …?”' },
              { term: 'Relationships', text: '“How is … related to …?”' },
              { term: 'Comparison', text: '“How does … differ between …?”' },
            ],
          },
          { remember: 'In quantitative research, you can include a hypothesis (a prediction you can test with data) alongside your question. Qualitative research usually does not need a hypothesis. Be careful with words like “affects” and “causes”. Only use them if your study design can establish cause and effect. An ordinary survey mainly shows links between things. Correlation alone never proves that one thing causes another.' },
        ],
      },
      {
        title: 'How to improve a research question',
        blocks: [
          {
            table: [
              ['Weak question', 'Problem', 'Improved question'],
              [
                'Is social media good?',
                'Too broad and vague. It asks for a general judgement.',
                'At one high school, how is the time Grade 10 students spend on social media each day related to how well they concentrate when studying on their own?',
              ],
              [
                'Should schools ban mobile phones?',
                'It asks for a judgement about what should or should not happen, which is hard to answer with data.',
                'What do students and teachers at one high school think about how a rule limiting mobile phone use affects learning in class?',
              ],
              [
                'Why are students in Vietnam bad at English?',
                'It assumes the conclusion is true and covers too large a group.',
                'What difficulties do Grade 10 students at one high school face when they practise speaking English?',
              ],
            ],
          },
          { h: 'Steps to develop your RQ' },
          {
            steps: [
              { text: 'List 3 to 5 topics that really interest you.' },
              { text: 'Read an overview of the topic to learn how others have studied it.' },
              { text: 'Narrow down your topic by choosing the group, setting, aspect and variable.' },
              { text: 'Write at least 3 versions of your question.' },
              { text: 'Assess each version using the five criteria above and choose the best one.' },
              { text: 'Identify the key concepts in your question that you need to define clearly.' },
            ],
          },
          { remember: 'A first question is rarely good enough. Keep revising until it is narrow and you can answer it with data.' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Write 3 versions of the research question for your project.',
        'Score each version against the five criteria. Choose one version and explain your choice.',
        'Write a short paragraph (3 to 4 sentences) explaining why this question is worth studying and who will be interested in the answer.',
      ],
      product: ['Research Question Sheet (your final question, key concepts and reasons for doing the study).'],
    },
    takeaways: [
      { term: 'Narrow down', text: 'Narrow your topic down by choosing the group, setting, aspect and variable.' },
      { term: 'Make it researchable', text: 'You must be able to answer your question with data, without relying on opinions.' },
      { term: 'Test before you commit', text: 'Before you start, check that your question is clear and focused and that you can carry out the study ethically with the time and resources you have.' },
    ],
    end: 'A good research question shapes every part of the study that follows.',
  },
  literature: {
    code: 'A3',
    title: 'Build Your Literature Review',
    vi: 'How to bring earlier research together',
    sheet: 'Literature Matrix',
    goals: [
      'Explain the purpose of a Literature Review and how it differs from a list of summaries of individual sources.',
      'Follow a clear process to find, select and take notes on sources.',
      'Bring sources together by theme and identify a research gap.',
    ],
    parts: [
      {
        title: 'What is a Literature Review and why do you need one?',
        blocks: [
          { p: 'A Literature Review is the part of your report where you analyse and bring together studies, theories and data related to your research question. It shows how your study fits into what people already know.' },
          { p: 'A Literature Review helps you:' },
          {
            list: [
              { text: 'Understand the basic concepts and theories behind the problem.' },
              { text: 'Find out what others have studied, how they studied it and what they found.' },
              { text: 'Avoid repeating work others have already done and learn from their methods.' },
              { text: 'Show which gap your study helps to fill.' },
            ],
          },
          { key: 'A Literature Review goes beyond listing a summary of each article. You build an argument using several sources and lead readers to the question “Why do we need this study?”' },
        ],
      },
      {
        title: 'How to find, select and take notes on sources',
        blocks: [
          { h: 'Step 1: Search' },
          {
            list: [
              { text: 'Use the key concepts in your research question as search terms. Include words with similar meanings in both Vietnamese and English.' },
              { text: 'On Google Scholar, use quotation marks to search for an exact phrase (“academic stress”), OR to include more search terms and a minus sign (-) to leave out results that do not fit your topic.' },
              { text: 'Look through the References of a good article to find more sources. Check “Cited by” to find newer studies that cite the article.' },
            ],
          },
          { h: 'Step 2: Select your sources' },
          {
            p: 'Use the CRAAP Test (Stage 1) to assess your sources:',
            list: [
              { term: 'Academic Sources', text: 'Give these priority.' },
              { term: 'Sources from organisations', text: 'Use these when you need figures and background information.' },
              { term: 'How many', text: 'For a high school project, aim for about 8 to 12 good sources unless your teacher or the competition has different requirements.' },
            ],
          },
          { h: 'Step 3: Read and take notes' },
          {
            p: 'Use a Literature Matrix to record the same types of information for every source so you can compare them easily. The table has six columns:',
            list: [
              { text: 'Source (author and year).' },
              { text: 'Question or aim.' },
              { text: 'Methods and who was studied.' },
              { text: 'Main findings.' },
              { text: 'Limitations.' },
              { text: 'How closely the source relates to your research question.' },
            ],
          },
          { remember: 'Search widely, choose carefully, then take notes on every source in the same table.' },
        ],
      },
      {
        title: 'How to bring sources together and write your Literature Review',
        blocks: [
          { p: 'Synthesis means connecting several sources to see the big picture: where they agree, where they disagree and what is missing. Organise your writing by theme instead of discussing one source at a time.' },
          {
            list: [
              { text: 'Weak writing: “Source A says … Source B says … Source C says …”' },
              { text: 'Good writing: Give each paragraph one main idea. Bring together evidence from several sources, show how they are similar or different, then link the evidence to your research question.' },
            ],
          },
          {
            term: 'Identify the research gap',
            p: 'You may find a gap because:',
            list: [
              { text: 'No one has studied a particular group or setting (for example, high school students in Vietnam).' },
              { text: 'Earlier studies disagree.' },
              { text: 'Earlier methods have limitations.' },
              { text: 'The data are out of date.' },
            ],
          },
          { p: 'Many studies have … (Author A, year; Author B, year). However, researchers have yet to … . This study therefore explores …' },
          { remember: 'For a student project, you do not have to discover something completely new to make a contribution. You can also take an existing question and study it in a new setting using real data you collect yourself. Always use your own words and cite every idea and figure you take from another source. Use one consistent citation style (for example, APA 7).' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Find and select at least 8 relevant sources and assess them using the CRAAP Test.',
        'Complete the Literature Matrix for your chosen sources.',
        'Group your sources into 2 to 3 themes and write a short Literature Review (about 400 to 600 words). End with one sentence that states the research gap and leads into your research question.',
      ],
      product: ['Literature Matrix and a draft of your Literature Review.'],
    },
    takeaways: [
      { term: 'Synthesize, don’t summarize', text: 'Connect sources by theme instead of listing them one by one.' },
      { term: 'Be systematic', text: 'Follow the same steps each time you search for sources, assess them and take notes.' },
      { term: 'Find your place', text: 'Show what people already know, what is missing and which part of the gap your study fills.' },
    ],
    end: 'A good Literature Review shows that you understand why your study is needed. Simply showing how much you have read is not enough.',
  },
  method: {
    code: 'A4',
    title: 'Design Your Methodology',
    vi: 'A plan for collecting and analysing your data',
    sheet: 'Methodology Plan',
    goals: [
      'Explain the differences between quantitative, qualitative and mixed methods research.',
      'Choose methods and tools for collecting data that suit your research question.',
      'Identify who you will study, how you will choose your sample and which research ethics rules you must follow.',
    ],
    parts: [
      {
        title: 'Choose your research approach',
        blocks: [
          { p: 'Your Methodology is a detailed plan for how you will collect and analyse data to answer your research question. This part must be clear enough for someone else to understand what you did and repeat your study.' },
          {
            table: [
              ['Approach', 'Type of data', 'When to use it', 'Common ways to collect it'],
              [
                'Quantitative',
                'Numbers you can measure',
                'You want to measure how much or how often something happens, compare groups or look for links between variables',
                'Surveys using questionnaires with rating scales, experiments',
              ],
              [
                'Qualitative',
                'What people say, descriptions and observations',
                'You want to understand experiences, views and reasons',
                'Interviews, group discussions, observations',
              ],
              [
                'Mixed methods',
                'Both types of data',
                'You want to measure something and explain it in depth',
                'A survey followed by interviews with some of the participants',
              ],
            ],
          },
          { key: 'Start with your question and use it to choose your method. Questions such as “To what extent?”, “How many?” or “What is the link?” usually need quantitative data. Questions such as “How?”, “Why?” or “What was the experience like?” usually need qualitative data.' },
        ],
      },
      {
        title: 'What to include in your Methodology',
        blocks: [
          {
            table: [
              ['Part', 'Questions you need to answer'],
              ['Research design', 'Will you use a survey, interviews, an experiment or an analysis of documents? Why does this approach suit your question?'],
              [
                'Participants & Sampling',
                'What is the whole group you want to study (the population)? Who will you choose from that group (your sample), how many people will you choose and how will you choose them?',
              ],
              ['Instruments', 'What tools will you use (such as a questionnaire or an interview guide)? What does each tool measure?'],
              ['Procedure', 'What steps will you follow to collect data? Where will you collect the data and how long will it take?'],
              ['Data analysis plan', 'How do you plan to process and analyse your data?'],
              ['Ethics', 'How will you protect your participants?'],
            ],
          },
          {
            term: 'Sampling',
            p: 'You cannot ask everyone, so you choose a part of the group to collect data from.',
            list: [
              { term: 'Population', text: 'The whole group you want to learn about.' },
              { term: 'Sample', text: 'The part of that group you actually collect data from.' },
              { term: 'Random sampling', text: 'Choosing people at random helps your sample better represent the population.' },
              { term: 'Convenience sampling', text: 'Choosing people you can reach easily. It is faster, but the sample does not represent the whole population. If you use it, you must say so clearly and avoid applying your findings to a larger group.' },
              { term: 'In qualitative studies', text: 'There are usually fewer participants, because the aim is to understand them in depth, rather than to represent the whole population statistically.' },
            ],
          },
          {
            term: 'Designing your tools',
            p: 'In a questionnaire:',
            list: [
              { text: 'Ask about only one thing per question.' },
              { text: 'Use simple language.' },
              { text: 'Avoid leading questions (questions that suggest the answer you want).' },
              { text: 'Use a consistent rating scale (for example, 1 to 5).' },
              { text: 'Try your questionnaire out with a few people before you use it in the full study.' },
            ],
          },
          {
            table: [
              ['Concept', 'Meaning'],
              ['Validity', 'Does your tool really measure what you want it to measure?'],
              ['Reliability', 'If you measure the same thing again under similar conditions, do you get consistent results?'],
            ],
          },
          { remember: 'After reading this part, others should know who you asked, how you asked and how you analysed the answers.' },
        ],
      },
      {
        title: 'Research ethics when working with people',
        blocks: [
          {
            list: [
              { term: 'Voluntary participation', text: 'Participants have the right to say no or stop at any time without any negative consequences.' },
              { term: 'Informed consent', text: 'Before participants agree to take part, clearly explain the purpose of the study, what they will do and how you will use their data.' },
              { term: 'Participants under 18', text: 'You must follow school rules and get written permission from a parent or legal guardian, as the rules require.' },
              { term: 'Confidentiality and anonymity', text: 'Only collect names or other details that could identify people if you need them. Use codes (P01, P02…) and store the data securely.' },
              { term: 'Do no harm', text: 'Without proper guidance, avoid questions that put pressure on participants or touch on sensitive topics (such as serious mental health problems or violence).' },
              { term: 'Collect only what you need', text: 'Every question you ask must help you answer your research question.' },
            ],
          },
          { remember: 'Ask your teacher or supervisor to review your plan before you collect data. No study, however good, is worth risking your participants’ safety or privacy.' },
        ],
      },
    ],
    practice: { lead: 'Write a Methodology Plan. It includes:', steps: ['Your approach and why you chose it.', 'Your participants and how you will choose your sample.', 'Your tool: a questionnaire with 8 to 12 questions or a set of 5 to 8 interview questions.', 'The steps you will follow.', 'Your data analysis plan.', 'How you will meet ethical requirements, with a sample participant information and consent form.', 'Then try out your tool with 2 to 3 people and revise any questions they find hard to understand.'], product: ['Methodology Plan and a draft of your data collection tool.'] },
    takeaways: [
      { term: 'Match method to question', text: 'Your method must be suitable for answering your research question.' },
      { term: 'Be transparent about your sample', text: 'Explain who you chose, why you chose them and the limits of choosing your sample this way.' },
      { term: 'Protect participants', text: 'You must follow research ethics. This is a requirement for every study.' },
    ],
    end: 'A good method does not need to be complicated. It fits your question and lets others repeat your study.',
  },
  data: {
    code: 'A5',
    title: 'Collect & Analyse Data',
    vi: 'How to collect and analyse your data',
    sheet: 'Data Analysis Sheet',
    goals: [
      'Collect, record and organise your data according to your plan.',
      'Carry out basic analysis using descriptive statistics for quantitative data (numbers) and thematic analysis for qualitative data (words).',
      'Interpret your results carefully and honestly. Only draw conclusions that your data support.',
    ],
    parts: [
      {
        title: 'Collecting and managing your data',
        blocks: [
          { p: 'Follow your Methodology Plan closely as you collect data. If you need to change anything, such as the number of participants or how you approach them, record what you changed and why. You will need to include this information in your report.' },
          {
            list: [
              { term: 'Organise your data', text: 'For quantitative data, use a spreadsheet. Give each participant a separate row and each variable a separate column. Give each participant a unique code (P01, P02…).' },
              { term: 'Keep the original', text: 'Keep your original raw data as they are, work on a copy and save a backup in a safe place.' },
              { term: 'Data cleaning', text: 'Check for missing data, duplicate entries and unusual values. Never delete data just because they are different from what you expected. If you remove any data, you must record exactly why.' },
              { term: 'Interview data', text: 'Only make an audio recording if the participant agrees. Make a transcript (a written record of what was said) and hide any details that could identify the participant.' },
            ],
          },
          { key: 'Unexpected results are still valid. The aim of research is to find out what is true, not to prove yourself right.' },
        ],
      },
      {
        title: 'Basic analysis of quantitative data',
        blocks: [
          {
            table: [
              ['Measure', 'What it means', 'Formula (Google Sheets / Excel)'],
              [
                'Frequency & percentage',
                'How many people chose each answer. % = (number of people who chose that answer ÷ total number of people who answered) × 100',
                'COUNTIF',
              ],
              ['Mean', 'The sum of all the values divided by the number of values. Extreme values can easily affect the mean.', 'AVERAGE'],
              ['Median', 'The middle value when you put the data in order (with an even number of values, the average of the two middle ones). Extreme values have less effect on the median.', 'MEDIAN'],
              ['Mode', 'The value that appears most often', 'MODE'],
              ['Spread', 'How close the values are to the mean or how far they spread out around it (standard deviation)', 'STDEV'],
              ['Correlation', 'How strongly two variables change together. The correlation coefficient r ranges from −1 to +1.', 'CORREL'],
            ],
          },
          { remember: 'Correlation does not mean causation. If two variables change together, you cannot conclude from that alone that one causes the other. Other factors may be involved. If your sample is small or you used a convenience sample (people who were easy to reach), describe your results only for the people in your sample. At high school level, descriptive statistics are usually enough. If you want to use a statistical test, study the conditions for using it carefully or ask your teacher for guidance.' },
        ],
      },
      {
        title: 'Analysing qualitative data and interpreting your results',
        blocks: [
          { p: 'Thematic Analysis is a common way to find patterns of meaning in qualitative data. Braun and Clarke (2006) described the method in six stages:' },
          {
            steps: [
              { term: 'Get to know your data', text: 'Read the transcripts several times and note your first impressions.' },
              { term: 'Create your first codes (coding)', text: 'Give short labels to passages that express a meaningful idea.' },
              { term: 'Look for themes', text: 'Group related codes into possible themes.' },
              { term: 'Review your themes', text: 'Check whether each theme fits both the passages you selected and the data as a whole.' },
              { term: 'Define and name your themes', text: 'Describe clearly what each theme tells you.' },
              { term: 'Write your report', text: 'Present each theme with typical quotes as evidence. Keep the speakers anonymous.' },
            ],
          },
          {
            term: 'Interpret your results carefully',
            p: 'Make a clear distinction between:',
            list: [
              { term: 'Results', text: 'What your data show.' },
              { term: 'Interpretation', text: 'What the results might mean.' },
              { term: 'Limitations', text: 'What you cannot conclude from the data.' },
            ],
          },
          { remember: 'Do not pick out only the data that support your assumptions.' },
        ],
      },
    ],
    practice: {
      lead: 'Complete your Data Analysis Sheet with these parts:',
      steps: [
        'A table of data that you have organised, cleaned and made anonymous.',
        '3 to 5 key results, using draft tables or charts for quantitative data, or themes with quotes for qualitative data.',
        '3 to 5 short sentences interpreting each result, and one paragraph explaining the limits of your data.',
      ],
      product: ['Data Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Stay organised', text: 'Organise your data, keep the original and keep a clear record of how you clean the data.' },
      { term: 'Match analysis to data', text: 'Use descriptive statistics for numbers and thematic analysis for words.' },
      { term: 'Interpret honestly', text: 'Only draw conclusions your data support. Never confuse correlation with causation.' },
    ],
    end: 'Data do not speak for themselves. The way you analyse and interpret them gives them meaning.',
  },
  write: {
    code: 'A6',
    title: 'Write Your Research Report',
    vi: 'How to write your research report',
    goals: [
      'Plan and write a complete report from Introduction to Conclusion.',
      'Use a clear, objective academic style and cite your sources correctly.',
      'Review and finish your report before you submit it.',
    ],
    parts: [
      {
        title: 'Plan your writing using the work you already have',
        blocks: [
          { p: 'You already have a starting point. You can build each part of your report from work you completed in earlier lessons:' },
          {
            table: [
              ['Section', 'What to use', 'Suggested length'],
              ['Introduction', 'Research Question Sheet', '300 to 400 words'],
              ['Literature Review', 'Literature Matrix and your draft from A3', '400 to 600 words'],
              ['Methodology', 'Methodology Plan (use the past tense and update the plan to reflect what you actually did)', '300 to 500 words'],
              ['Results', 'Data Analysis Sheet', '400 to 600 words'],
              ['Discussion', 'Your results, Literature Review and the section on limitations', '500 to 700 words'],
              ['Conclusion', 'Research question and key findings', '200 to 300 words'],
              ['Abstract', 'The whole report', '150 to 250 words'],
            ],
          },
          { p: 'These lengths are only a guide. Follow the requirements set by your teacher or the competition first. On this page, the question and objectives, and the limitations, have their own boxes, so you do not need to write them again in the Introduction and Discussion.' },
          { key: 'You can write the sections in a different order from the one in your report. One order that works well is Methodology, Results, Introduction and Literature Review, Discussion, Conclusion, then finally Abstract and Title.' },
        ],
      },
      {
        title: 'Writing each section',
        blocks: [
          {
            list: [
              { term: 'Introduction', text: 'Start with the big picture, then narrow your focus. Give the background, explain the problem and the research gap, then state your research question and aims.' },
              { term: 'Methodology', text: 'Write in the past tense. Give enough detail for someone else to repeat your study. Clearly explain how you chose your sample, what the limitations were and what steps you took to follow ethical guidelines.' },
              { term: 'Results', text: 'Report what you found and save detailed interpretation for later. Give each table and chart a number and a title, and mention it in the text. Include unexpected results too.' },
              { term: 'Discussion', text: 'Answer the question “So what?” Summarise your key findings, interpret them and compare them with the studies in your Literature Review. Do your results support earlier research or differ from it? Describe the limitations, then explain what your findings could mean in practice and give your recommendations.' },
              { term: 'Conclusion', text: 'Answer your research question directly. Do not introduce new data or arguments.' },
              { term: 'Abstract', text: 'Write this section last. Include the problem, your methods, your main results and your conclusion.' },
            ],
          },
          { remember: 'Discussing the limitations of your study, such as a small sample, a convenience sample or a short study period, does not weaken your report. It shows that you are honest and understand your research.' },
        ],
      },
      {
        title: 'Writing style, citations and revision',
        blocks: [
          {
            term: 'Academic writing style',
            p: 'Be clear, objective and precise.',
            list: [
              { term: 'Avoid', text: 'Absolute claims such as “proves”, “always” and “all” when your data only show a trend.' },
              { term: 'Choose', text: 'Words that match the strength of your evidence, such as “shows”, “suggests that” or “is consistent with”.' },
            ],
          },
          { term: 'Citations', p: 'Use one citation style throughout your report (APA 7 is a common choice unless another style is required). Every source you cite in the text must appear in your References list, and you must cite every source on that list in the text.' },
          { h: 'Checklist before you submit' },
          {
            steps: [
              { text: 'Does your Conclusion answer the research question you asked?' },
              { text: 'Is your Methodology suitable for answering your question, and did you get your Results by following the methods you described in your Methodology?' },
              { text: 'Do the numbers match across the text, tables, charts and Abstract?' },
              { text: 'Do your data or sources support your claims?' },
              { text: 'Have you cited the source of every idea and figure you took from someone else?' },
              { text: 'Have you clearly stated the limitations of your study?' },
              { text: 'Have you checked your spelling and grammar and made sure the formatting is consistent?' },
              { text: 'Have you asked at least one person to read your draft and give you feedback?' },
            ],
          },
          { remember: 'Claim as much as your data show, and no more.' },
        ],
      },
    ],
    practice: { lead: 'Write your full report from Introduction to Conclusion, then add the Abstract and References. Set your draft aside for at least one day. Read each section aloud, then revise it using the checklist above.', steps: [], product: ['Research Report: a complete research report with a clear structure.'] },
    takeaways: [
      { term: 'Build from what you have', text: 'Put your report together using the work you completed in earlier lessons.' },
      { term: 'Stay honest and precise', text: 'Match your claims to the strength of your evidence and state the limitations clearly.' },
      { term: 'Revise before you submit', text: 'To write a good report, start with a draft and then review it carefully.' },
    ],
    end: 'Writing your report is more than the final step in your research. It allows others to understand, check and build on your work.',
  },
  'read-poster': {
    code: 'B1',
    title: 'Explore a Real Research Poster',
    vi: 'How a sample research poster is built',
    goals: [
      'Explain what a research poster is for and how it differs from a report.',
      'Identify the layout of a poster and the purpose of each part.',
      'Assess what a poster does well and what could be improved.',
    ],
    parts: [
      {
        title: 'What is a research poster?',
        blocks: [
          { p: 'A Research Poster is a short visual summary of a study. People often use research posters at conferences, science exhibitions or competitions. Visitors usually walk past many posters and spend only a short time looking at each one, so your poster must get its main message across quickly. It also gives you and your viewers a starting point for a conversation.' },
          { key: 'A poster is not a miniature report. A report helps readers check every step of your research. A poster helps viewers quickly understand what matters most and makes them want to ask questions.' },
        ],
      },
      {
        title: 'Parts of a poster',
        blocks: [
          {
            table: [
              ['Part', 'Purpose', 'What you could include'],
              [
                'Title',
                'Catch people’s attention and tell them what your study is about',
                'A clear, short title for your study, the author’s name, the school and the supervisor’s name',
              ],
              ['Introduction / Background', 'Explain why the problem matters', 'Brief background information and your research question'],
              ['Methods', 'Show how you carried out the study', 'A summary of your methods, who or what you studied and your sample size. You can use a diagram.'],
              ['Results', 'Present your key findings', 'Charts, tables and important figures. This section usually takes up the most space.'],
              [
                'Discussion / Conclusion',
                'Explain what your results mean',
                'Your main message, what your findings could mean in practice and important limitations',
              ],
              [
                'References & Acknowledgements',
                'Give credit to your sources and the people who helped you',
                'A few key sources, a note of thanks and contact details',
              ],
            ],
          },
          { term: 'Layout and reading order', p: 'Posters usually have 2 to 4 columns. You read them from left to right and from top to bottom. If the reading order could be confusing, use numbers or arrows to guide your viewers.' },
          { remember: 'A poster has nearly all the parts of a report, but each one is much shorter. Results usually take up the most space.' },
        ],
      },
      {
        title: 'Evaluating a poster',
        blocks: [
          {
            table: [
              ['An effective poster', 'A poster that needs improvement'],
              ['You can understand the main message in just a few seconds.', 'You cannot tell what the study is trying to say.'],
              [
                'The reading order feels natural, and you can see which information is most important.',
                'The information is scattered, so it is hard to tell where to start reading.',
              ],
              ['You can read the text from a few steps away.', 'The text is too small and the paragraphs are long.'],
              [
                'You can understand the charts on their own because they have titles, labels and units.',
                'The charts lack labels or explanations and are hard to understand.',
              ],
              ['You have enough information to assess the methods and results.', 'Details about how the study was carried out or the sample size are missing.'],
            ],
          },
          { remember: 'Each competition or conference has its own rules about poster size, orientation (portrait or landscape), language and required content. Always read the organisers’ instructions before you start designing your poster.' },
        ],
      },
    ],
    practice: {
      lead: 'Read the sample poster below and complete the Poster Analysis Sheet:',
      steps: [
        'State the poster’s main message.',
        'List its parts and assess how each one is presented.',
        'Write down 3 strengths and 3 things you could improve.',
        'Identify 3 principles you want to use when designing your own poster.',
      ],
      product: ['Poster Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Poster ≠ mini report', text: 'Use your poster to get the most important point across. Do not copy the whole report onto it.' },
      { term: 'Structure guides the eye', text: 'A clear layout and reading order help viewers understand your poster quickly.' },
      { term: 'Evaluate to improve', text: 'Analysing other people’s posters is the best way to learn how to design your own.' },
    ],
    end: 'A good poster helps viewers understand your research quickly and makes them want to learn more.',
  },
  findings: {
    code: 'B2',
    title: 'Select Key Findings',
    vi: 'How to choose your most important findings',
    sheet: 'Key Findings Sheet',
    goals: [
      'Identify the key message of your study.',
      'Choose your 3 to 5 most important findings and leave out unnecessary information.',
      'Shorten your text while staying true to your data.',
    ],
    parts: [
      {
        title: 'Start with your key message',
        blocks: [
          { p: 'Your key message is the shortest answer to your research question that you want viewers to remember. Ask yourself, “If viewers remember only one sentence about my study, what should it be?”' },
          { p: 'Use this pattern to write your key message: [Group you studied] + [most important finding] + [what it means or why it stands out].' },
          { key: 'Every part of your poster, from the charts to the text, must help viewers understand your key message. If something does not help you get that message across, consider leaving it out.' },
        ],
      },
      {
        title: 'Choose your findings and cut unnecessary details',
        blocks: [
          {
            p: 'A finding belongs on your poster when:',
            list: [
              { text: 'It directly answers your research question.' },
              { text: 'Your data clearly support it.' },
              { text: 'It stands out or matters to your viewers.' },
              { text: 'You can easily show it visually.' },
            ],
          },
          {
            table: [
              ['What to do', 'Content'],
              ['Keep as it is', 'Research question, key message, key findings and important limitations'],
              [
                'Shorten',
                'Background, methods (include only who or what you studied, the tools you used, your sample size and how you analysed the data) and interpretation',
              ],
              [
                'Leave off the poster',
                'Detailed procedures, secondary results, a long literature review and detailed data tables (keep these handy to help you answer questions)',
              ],
            ],
          },
          { p: 'You can use a sentence that states a conclusion as the heading for each section. For example, you could replace “Survey results” with a sentence that states the main finding of that section. This helps viewers understand the point more quickly.' },
          { remember: 'If something does not help viewers understand the key message, leave it in the report.' },
        ],
      },
      {
        title: 'Be selective and stay honest',
        blocks: [
          {
            list: [
              { term: 'Do not leave out a result just because it does not look good', text: 'If a result conflicts with other findings or differs from what you expected and directly relates to your question, keep it on the poster or mention it briefly.' },
              { term: 'Do not exaggerate', text: 'Match your claims to the strength of your evidence. Correlation does not show cause and effect, and a small sample does not represent the whole population.' },
              { term: 'Keep important limitations', text: 'Include your sample size and how you chose your sample on the poster.' },
              { term: 'Keep it short', text: 'Use short sentences, bullet points and keywords. Many guides recommend keeping the total amount of text on your poster to about 300 to 800 words, depending on the paper size. Follow the organisers’ rules first.' },
            ],
          },
          { remember: 'When you shorten your text, keep the meaning accurate. You must keep any information you leave off the poster in your report or in the notes you prepare so you can answer questions about it.' },
        ],
      },
    ],
    practice: {
      lead: 'Complete your **Key Findings Sheet** with these parts:',
      steps: [
        'Your **key message** in one sentence.',
        '3 to 5 findings in order of importance, each with evidence (figures or quotes).',
        'A Keep / Shorten / Leave out table.',
        'A short draft for each section of your poster, with a word limit for each section.',
      ],
      product: ['Key Findings Sheet.'],
    },
    bold: 'key message',
    takeaways: [
      { term: 'Start with the message', text: 'Decide on one key message before you choose what to include.' },
      { term: 'Less but clearer', text: 'Keep 3 to 5 findings and leave out anything that does not help you get your message across.' },
      { term: 'Stay truthful', text: 'Do not exaggerate or leave out important results or limitations.' },
    ],
    end: 'Deciding what to say and what to leave out is part of thinking like a researcher.',
  },
  chart: {
    code: 'B3',
    title: 'Visualise Your Data',
    vi: 'Ways to show your data',
    sheet: 'Visual Set',
    goals: [
      'Choose the right chart or image for the message you want to share.',
      'Design clear, accurate and honest charts.',
      'Visualise both quantitative data (numbers) and qualitative data (descriptions).',
    ],
    parts: [
      {
        title: 'Choose the right way to show your data',
        blocks: [
          {
            table: [
              ['Purpose', 'Type of visual', 'What to keep in mind'],
              ['Compare groups or categories', 'Bar chart', 'The easiest type to read and the most common'],
              ['Show change over time', 'Line chart', 'Use this when you have data for several points in time in a row'],
              [
                'Show each part as a share of the whole',
                'Pie chart or bar chart',
                'Use a pie chart only when you have a few categories (about 5 or fewer). For more categories, use a bar chart',
              ],
              ['Show the relationship between two variables', 'Scatter plot', 'A good choice for showing a correlation'],
              ['Show the distribution of one variable', 'Histogram', 'Shows whether the values are close together or spread out'],
              ['Highlight one important number', 'A number in large text with a short explanation', 'Use this for a key finding'],
              [
                'Show qualitative data',
                'A table of themes, quotes that represent the main ideas, or a concept map',
                'Quotes must not reveal who said or wrote them',
              ],
            ],
          },
          { key: 'Start with your message, then choose the type of chart. Ask yourself “What do I want people to see?” instead of “Which chart looks good?”' },
        ],
      },
      {
        title: 'How to make clear and honest charts',
        blocks: [
          {
            list: [
              { term: 'One chart, one message', text: 'Use a title that clearly states what the chart shows.' },
              { term: 'Include all labels', text: 'Label the axes and give the units. Include a key to identify the groups and give the sample size (n).' },
              { term: 'Start bar charts at 0', text: 'Cutting off part of the axis makes differences look bigger than they are and can easily mislead people.' },
              { term: 'Use a few colours that stand out clearly from each other', text: 'Do not rely on red and green alone to tell things apart. Some people cannot see the difference between these colours.' },
              { term: 'Remove unnecessary decoration', text: 'Avoid 3D effects, shadows and patterned backgrounds.' },
              { text: 'Give the source when you use data from another organisation or study.' },
            ],
          },
          { remember: 'A chart makes an argument through an image. Distorting a chart by cutting off part of an axis or choosing dates that favour your argument is a form of dishonesty in research.' },
        ],
      },
      {
        title: 'Tools and steps',
        blocks: [
          { p: 'You can make charts in Google Sheets or Excel, then adjust the layout in Canva or PowerPoint. Here are some steps you can follow:' },
          {
            steps: [
              { text: 'Decide what message each chart should convey.' },
              { text: 'Choose the right type of chart.' },
              { text: 'Make a first draft using data you have checked.' },
              { text: 'Adjust the title, labels, colours and font size.' },
              { term: 'Quick check', text: 'Show someone the chart for a few seconds and ask what they understood. If they cannot tell you the message, make the chart simpler.' },
              { text: 'Export the image at a high enough resolution for it to print clearly.' },
            ],
          },
          { remember: 'Decide on the message first, then choose the chart.' },
        ],
      },
    ],
    practice: { lead: 'Create a **Visual Set** of **2 to 4 visuals** for your poster. Give each visual a title that states its message. Include axis labels and units (if it has any), the sample size and the data source. Test your visuals with at least 2 people, write down what they understood and make changes if needed.', steps: [], product: ['Visual Set.'] },
    takeaways: [
      { term: 'Message first, chart second', text: 'Choose a visual based on what you want to say.' },
      { term: 'Clarity and honesty', text: 'Your charts must be clear, include all labels and never mislead people.' },
      { term: 'Test with real viewers', text: 'You can judge how good a chart is by how quickly people understand it.' },
    ],
    end: 'Your data can only convince people if they can see and understand it.',
  },
  design: {
    code: 'B4',
    title: 'Design Your Poster',
    vi: 'A clear layout for your poster',
    goals: [
      'Organise your content so the layout is clear and readers know what to read next.',
      'Use text, colour and white space to make your poster as easy to read as possible.',
      'Check your finished poster and get it ready to print or present.',
    ],
    parts: [
      {
        title: 'Layout and reading order',
        blocks: [
          {
            list: [
              { term: 'Check the requirements first', text: 'Check the size (usually A0, A1 or smaller), whether the poster should be portrait or landscape, the language and which sections you must include.' },
              { text: 'Draw a wireframe (a simple layout sketch) on paper before you start on the computer, so you can try different layouts.' },
              { text: 'Use a grid of 2 to 4 columns to keep the blocks of content neat and lined up.' },
              { term: 'Make the most important parts stand out', text: 'Make the Title stand out most. Give the Results plenty of space. Make the main message and the Conclusion easy to find.' },
              { term: 'Guide the reader’s eye', text: 'Arrange the content so people read from left to right and from top to bottom. Use numbers or arrows when needed.' },
            ],
          },
          { key: 'People should see three things straight away: what you studied (Title), what you found (Results) and what it means (Conclusion).' },
        ],
      },
      {
        title: 'Text, colour and white space',
        blocks: [
          {
            table: [
              ['Element', 'Guideline'],
              ['Fonts', 'Use 1 to 2 font families. Choose fonts that are easy to read and use them consistently across your poster'],
              [
                'Font size',
                'Make the title the largest, followed by the headings and then the body text. For large posters (A0 or A1), the usual advice is to use at least about 72 pt for the title and at least about 24 pt for the body text. For smaller posters, scale the font sizes down to fit and always check that the text is easy to read',
              ],
              [
                'Colour',
                'Choose 2 to 3 main colours. Make sure the text stands out clearly against the background. Avoid patterns that make the text hard to read',
              ],
              ['White space', 'Leave margins around the edges and space between blocks of content. Do not fill every space on your poster'],
              ['Alignment', 'Keep the alignment consistent. Align paragraphs to the left'],
              ['Images', 'Use high-quality images that you have the right to use and give the source of each one. Avoid blurry images'],
            ],
          },
          { remember: 'People often skip posters packed with text. White space helps people see the information more easily, so it serves a purpose.' },
        ],
      },
      {
        title: 'Check and finish your poster',
        blocks: [
          { h: 'Checklist before you print or submit your poster' },
          {
            steps: [
              { text: 'Can you read the main text from 1 to 2 metres away?' },
              { text: 'Can someone tell you the main message after looking at your poster for a few seconds?' },
              { text: 'Do the numbers on your poster match those in your report?' },
              { text: 'Are your spelling and formatting consistent?' },
              { text: 'Have you listed your sources for information and images and included your acknowledgements?' },
              { text: 'Have you exported the file at the required size and resolution, usually as a PDF?' },
              { text: 'Have you printed a small test copy (for example, on A4 paper) to check the layout?' },
            ],
          },
          { remember: 'Before you print, show it to someone who does not know your topic.' },
        ],
      },
    ],
    practice: { lead: 'Use your Key Findings Sheet and Visual Set to design a complete poster. Sketch the layout on paper, create the poster with a tool of your choice, complete the checklist and make changes based on feedback from at least one person who has looked at your draft.', steps: [], product: ['Research Poster (PDF) and completed Poster Checklist.'] },
    takeaways: [
      { term: 'Plan the flow', text: 'Make it clear which parts are most important and what order to read them in.' },
      { term: 'Design for readability', text: 'Use text, colour and white space to make your poster easier to read, not just to decorate it.' },
      { term: 'Test before you print', text: 'Ask people to look at your poster and test how well it works before you finish it.' },
    ],
    end: 'Good design cannot improve the research itself, but it helps people notice your work.',
  },
  present: {
    code: 'B5',
    title: 'Present & Defend Your Research',
    vi: 'How to explain and defend your research',
    goals: [
      'Use your poster to plan a well-organised talk that fits the time you have.',
      'Use presentation skills to speak clearly and confidently.',
      'Answer questions and defend your findings honestly, using evidence.',
    ],
    parts: [
      {
        title: 'Plan your talk',
        blocks: [
          { p: 'Do not read your poster aloud. Use it as a visual guide while you tell your audience the story of your research in your own words. The time limit depends on the requirements and is usually 3 to 5 minutes. Here is one way to plan a 3-minute talk:' },
          {
            table: [
              ['Part', 'What to cover', 'Suggested time'],
              ['Opening', 'The problem and why it matters', 'about 20 seconds'],
              ['Question and methods', 'Research question and a brief explanation of how you carried out the study', 'about 40 seconds'],
              ['Main findings', 'Point to the charts and explain what the data shows', 'about 80 seconds'],
              ['Meaning and limitations', 'What the results mean and the main limitations of your study', 'about 30 seconds'],
              ['Closing', 'Repeat your main message and invite questions', 'about 10 seconds'],
            ],
          },
          { key: 'Use everyday spoken language. Keep your sentences short, explain technical terms and stress your main message. Prepare a short version too (about 30 seconds) for people who have little time.' },
        ],
      },
      {
        title: 'Presentation skills',
        blocks: [
          {
            list: [
              { term: 'Voice', text: 'Speak at a fairly slow pace and pause at the main points.' },
              { term: 'Eye contact and posture', text: 'Look at your audience. Avoid staring at your poster or notes as you read. Stand where you will not block the poster.' },
              { term: 'Notes', text: 'Use only keywords in your notes. Do not memorise your talk word for word.' },
              { term: 'Practise with a clear purpose', text: 'Practise on your own and time yourself. Make an audio or video recording so you can review your talk. Then practise in front of friends or your adviser and ask for feedback.' },
            ],
          },
          { h: 'Assess your own talk' },
          {
            table: [
              ['What to check', 'What makes a good talk'],
              ['Message', 'Your audience can repeat your main message'],
              ['Evidence', 'Your data supports your claims'],
              ['Structure and timing', 'Your talk has a beginning, a middle and an end, and you keep to the time limit'],
              ['Communication', 'You speak clearly, make eye contact and use language people can understand'],
              ['Handling questions', 'You answer questions directly and honestly'],
            ],
          },
          { remember: 'Talk to your audience. Do not read the poster aloud.' },
        ],
      },
      {
        title: 'Answer questions and defend your research',
        blocks: [
          {
            table: [
              ['Type of question', 'Example', 'How to answer'],
              ['Clarifying a concept', '“What do you mean by ‘level of concentration’?”', 'Explain how you defined the term in your study and how you measured it'],
              [
                'Methods',
                '“Why did you choose interviews? Was your sample large enough?”',
                'Explain how your research question guided your choice. Acknowledge the limitations and explain how to interpret the results',
              ],
              [
                'Results and interpretation',
                '“Could there be another explanation? Did one thing cause the other?”',
                'Explain that a correlation does not show that one thing caused the other. Give other possible explanations',
              ],
              [
                'Limitations and next steps',
                '“If you did the study again, what would you change?”',
                'Describe the actual limitations of your study and specific ways to improve it',
              ],
              ['Meaning', '“How can people use these results?”', 'Explain what the results suggest, keeping your claims within what the evidence supports'],
            ],
          },
          { h: 'How to answer questions' },
          {
            steps: [
              { text: 'Listen to the whole question. If anything is unclear, ask the person to explain or repeat the question back to check that you have understood it.' },
              { text: 'Give a short, direct answer first. Then support it with evidence from your data.' },
              { text: 'If you do not know, say so honestly and explain how you would find out. Never make up an answer.' },
              { text: 'Be open to criticism and willing to learn. When you defend your research, explain how the evidence supports your reasoning. Avoid getting into an argument.' },
            ],
          },
          { remember: 'Admitting the limitations of your study shows that you understand your research well. It is not a weakness.' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Write an outline for a talk that fits the required time limit.',
        'Practise, record your talk and assess it using the table above.',
        'Prepare answers to at least 6 questions you expect people to ask. Cover at least 4 types of question from the table above.',
        'Practise answering questions with someone acting as a judge. Then make changes based on their feedback.',
      ],
      product: [
        'Research Poster and presentation: a complete poster, a Presentation Outline, a Q&A Preparation Sheet and one recording of a practice talk.',
      ],
    },
    takeaways: [
      { term: 'Talk, don’t read', text: 'Use your poster as a visual guide and talk your audience through your research in your own words.' },
      { term: 'Practice deliberately', text: 'Practise, record yourself, get feedback and improve your talk.' },
      { term: 'Defend with evidence, answer with honesty', text: 'Use your data to defend your findings and be honest about the limitations of your study.' },
    ],
    end: 'Your research is only truly complete when you can explain it to others and defend it.',
  },
};
