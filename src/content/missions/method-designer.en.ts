import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-report',
  tone: 'ink',
  art: 'report',
  minutes: '10-15',
  real: false,
  note: 'The research question and the plan here are for practice. Nobody has been surveyed and there is no data. Linh, Khoi and An are made-up characters.',
  stages: [
    {
      id: 'design-stage',
      name: 'Design',
      title: 'Choose the approach and the design',
      say: { who: 'linh', text: 'We have a research question. Next comes Methods: how we are going to answer it. You decide, and the rest of us carry it out.' },
      blocks: [
        {
          type: 'read',
          id: 'brief',
          title: 'Design brief',
          rows: [
            ['Research question', 'How is time on social media before bed related to sleep quality among high school students?'],
            ['Objective', 'To see whether the two go together, right now'],
            ['Who we want to talk about', 'High school students aged 15 to 18 at our school'],
            ['Two main things', 'Time on social media before bed, sleep quality'],
            ['Kind of relationship', 'An [[association|association]], not yet a question about causes'],
          ],
        },
        {
          type: 'ask',
          id: 'approach',
          question: 'Which approach suits this question best?',
          options: [
            { id: 'qual', text: 'Qualitative: long interviews with a few students about their evenings.', why: 'Interviews show what people think and why, which suits “what is it like” questions. A few students are not enough to see whether two numbers go together.' },
            { id: 'quant', text: 'Quantitative: collect numerical data on social media use and sleep quality from many students, then compare the results.', right: true, why: 'The question asks whether two things go together. To see that, we need numbers from many people.', then: 'Good, we will work with numbers. Khoi is asking: ask once, or more than once?' },
            { id: 'mixed', text: 'Mixed Methods: a questionnaire for many students and long interviews too.', why: 'This is useful when you also want to understand reasons. Our question does not ask for reasons yet, and doing both takes much more time to collect and analyse the data.' },
          ],
        },
        {
          type: 'ask',
          id: 'design',
          question: 'Which study design would answer our question and be practical for our team?',
          options: [
            { id: 'longit', text: 'Longitudinal: ask the same students several times over a year.', why: 'This design shows what changes over time. Our question is only about now, and a year is too long for the team.' },
            { id: 'experiment', text: 'Experimental: ban half of them from phones at night, then compare.', why: 'Experiments can help us investigate causes. Here we only want to know whether the two variables are linked. Before asking students to change their sleep habits, we would need to explain the study and get their consent.' },
            { id: 'cross', text: 'Cross-sectional: ask many students once, in the same period.', right: true, why: 'Surveying many students once lets us check whether social media use and sleep quality are linked now. A [[cross-sectional|cross-sectional]] study cannot tell us which came first.', then: 'I have written that into the design. An has one more question for you.' },
            { id: 'case', text: 'Case study: closely follow one student who uses their phone late at night.', why: 'Following one person tells you a lot about them, but not what other students are like.' },
          ],
        },
        {
          type: 'ask',
          id: 'change',
          who: 'an',
          if: { of: 'design', is: ['cross'] },
          question: 'If the question became “how does sleep change over a year”, which design would fit?',
          options: [
            { id: 'again', text: 'Longitudinal: ask the very same students again later.', right: true, why: 'To see change you must ask the same people at least twice. That is [[longitudinal|longitudinal]].' },
            { id: 'bigger', text: 'Still ask once, but ask many more students.', why: 'Asking once gives one snapshot. More people do not give you a second point in time.' },
            { id: 'ages', text: 'Ask once, and have students remember how they slept last year.', why: 'Memories of sleep from a year ago are often wrong, so the numbers are hard to trust.' },
          ],
        },
      ],
    },
    {
      id: 'people-stage',
      name: 'Participants',
      title: 'Define the participants and the sampling method',
      say: { who: 'khoi', text: 'The school will let us use class lists. Grades 10, 11 and 12 each have about 300 students. We need to know who can join, then pick a [[sample|sample]].' },
      blocks: [
        {
          type: 'ask',
          id: 'criteria',
          question: 'Which conditions should participants meet?',
          many: true,
          options: [
            { id: 'school', text: 'They are in grades 10 to 12 at our school.', right: true, why: 'That is exactly [[the group we want to talk about|population]].' },
            { id: 'poor', text: 'They feel they are not sleeping well.', why: 'If only poor sleepers are asked, there are no good sleepers left to compare with.' },
            { id: 'agree', text: 'They agree, and a parent agrees if they are under 18.', right: true, why: 'Nobody is included before they have given [[consent|consent]].' },
            { id: 'heavy', text: 'They use social media more than 3 hours a day.', why: 'We need to compare students who use social media a little with those who use it a lot. Asking only heavy users leaves out one end of that range.' },
          ],
        },
        {
          type: 'ask',
          id: 'sampling',
          who: 'khoi',
          question: 'Which way of choosing makes the sample most like the whole school?',
          options: [
            { id: 'friends', text: 'Convenience: give the form to classes our team knows.', why: 'This is [[convenience|convenience]] sampling: quick and doable, but friends tend to be alike, so they may not be like the whole school.', then: 'This works if we cannot get the lists. But we have to be honest about it, so pick the sentence below.' },
            { id: 'random', text: 'Random: draw 40 names from each grade’s list.', right: true, why: 'A [[random|random]] draw gives students in the same grade the same chance, and drawing by grade leaves no grade out. 120 students is a number a student team can handle; more would give steadier results.', then: 'We will ask for the lists and draw names. If someone says no, we record how many did.' },
            { id: 'online', text: 'Volunteer: post a link online and let anyone answer.', why: 'Students who spend a lot of time online may be more likely to see the link and respond. That could bias the sample towards heavy users.' },
          ],
        },
        {
          type: 'ask',
          id: 'honest',
          who: 'khoi',
          if: { of: 'sampling', is: ['friends'] },
          question: 'If we use convenience sampling, what must the plan say?',
          options: [
            { id: 'all', text: 'The results still hold for all students, as the number is large.', why: 'Even a large sample can be biased. Asking more people cannot fix bias in how you choose them.' },
            { id: 'limit', text: 'These students may differ from others at our school, so our conclusions apply only to those we surveyed.', right: true, why: 'Writing the limit tells the reader how far the results can go.' },
            { id: 'silent', text: 'Nothing needs saying, as long as the forms are filled in fully.', why: 'Readers need to know how people were chosen before they can judge the results.' },
          ],
        },
      ],
    },
    {
      id: 'measure-stage',
      name: 'Variables',
      title: 'Define and measure the variables',
      say: { who: 'an', text: 'I’ve listed a few things we could ask about. Each one is a [[variable|variable]]. Can you help me sort them? Which is the independent variable (what we use to group students for comparison) and which is the dependent variable (the outcome we compare)?' },
      blocks: [
        {
          type: 'sort',
          id: 'vars',
          title: 'Sort the variables',
          text: 'A control variable is another factor that could affect sleep. We [[record it|control]] so we can take it into account when comparing groups.',
          kinds: [
            { id: 'iv', name: 'Independent variable', vi: 'used to group students' },
            { id: 'dv', name: 'Dependent variable', vi: 'the outcome' },
            { id: 'cv', name: 'Control variable', vi: 'also recorded' },
            { id: 'skip', name: 'Do not measure', vi: '' },
          ],
          cards: [
            { id: 'use', short: 'Time on social media', text: 'Minutes on social media before sleep', answer: ['iv'], why: 'We compare sleep quality across students who spend different amounts of time on social media before bed.' },
            { id: 'quality', short: 'Sleep quality', text: 'Sleep quality', answer: ['dv'], why: 'This is the outcome we care about, compared between light and heavy users.' },
            { id: 'age', short: 'Age', text: 'Age', answer: ['cv'], why: 'Age can affect both screen time and sleep.' },
            { id: 'homework', short: 'Homework', text: 'Hours of homework in the evening', answer: ['cv'], why: 'A lot of homework can push bedtime later, with or without social media.' },
            { id: 'colour', short: 'Phone case colour', text: 'Colour of the phone case', answer: ['skip'], why: 'There is no reason to think it has anything to do with the question. Every extra item makes the form longer.' },
          ],
        },
        {
          type: 'ask',
          id: 'sleep-measure',
          who: 'an',
          question: 'How should “sleep quality” be measured?',
          options: [
            { id: 'one', text: 'One question: “Do you sleep OK?”, answered yes or no.', why: 'Everyone understands “OK” differently, and two choices are too rough to show differences.' },
            { id: 'teacher', text: 'Ask teachers to note who yawns a lot in class.', why: 'People yawn for many reasons, and teachers do not see anyone sleep.' },
            { id: 'scale', text: 'Use a published sleep scale that has been tested with teenagers.', right: true, why: 'A tested scale has clear questions and others can compare with it. It is still [[self-report|self-report]], so we must say so.', then: 'I will find a scale, ask to use it and translate it with care.' },
          ],
        },
      ],
    },
    {
      id: 'tool-stage',
      name: 'Tool',
      title: 'Choose a data collection tool',
      say: { who: 'linh', text: 'We have 120 students and one homeroom period. Pick a tool, then we’ll write the questions together.' },
      blocks: [
        {
          type: 'ask',
          id: 'tool',
          question: 'Which tool fits this question and this sample?',
          options: [
            { id: 'interview', text: 'Interview: talk to each student for 20 minutes.', why: 'That is about 40 hours for 120 students, and long answers are hard to turn into numbers to compare.' },
            { id: 'survey', text: 'Survey: an anonymous form, the same questions for everyone.', right: true, why: 'The same questions for everyone can be compared, and 120 forms fit in one period.', then: 'So we build a form. Do not ask what we do not need.' },
            { id: 'observe', text: 'Observation: watch students use phones at break time.', why: 'The question is about the time before sleep, and we are not there to watch then.' },
            { id: 'secondary', text: 'Secondary data: take numbers that are already online.', why: 'Existing data works when it covers the right group and variables. Here we need students at our school.' },
          ],
        },
        {
          type: 'ask',
          id: 'items',
          question: 'Which questions belong on the form?',
          many: true,
          options: [
            { id: 'minutes', text: 'On your last school night, how many minutes were you on social media before sleep?', right: true, why: 'One particular night is easy to remember, and the answer is a number.' },
            { id: 'leading', text: 'Social media makes you sleep badly, doesn’t it?', why: 'This pushes people toward an answer and treats the cause as already certain.' },
            { id: 'bedtime', text: 'What time did you go to bed that night?', right: true, why: 'Bedtime is an easy part of sleep to remember, asked alongside the quality scale.' },
            { id: 'name', text: 'What are your full name and class?', why: 'An anonymous form needs no name. With names, people hold back.' },
          ],
        },
      ],
    },
    {
      id: 'steps-stage',
      name: 'Research ethics',
      title: 'Which ethical principles must the team follow?',
      say: { who: 'khoi', text: 'Before the survey goes out, whose permission do we need, and how do we protect participants?' },
      blocks: [
        {
          type: 'ask',
          id: 'ethics',
          who: 'khoi',
          question: 'Which principles must our team follow?',
          many: true,
          options: [
            { id: 'both', text: 'A parent or guardian agrees, and the student agrees too.', right: true, why: 'People under 18 need both. That is [[informed consent|consent]]: understand first, then agree.' },
            { id: 'teacher', text: 'The homeroom teacher agreeing for the whole class is enough.', why: 'A teacher can allow it in class, but cannot agree on behalf of families and students.' },
            { id: 'stop', text: 'Students may skip questions or stop at any time.', right: true, why: 'Saying yes at the start is no promise to finish, and stopping carries no penalty.' },
            { id: 'finish', text: 'Anyone who takes a form must finish it, so no data is missing.', why: 'Forcing people to finish does not respect them, and forced answers are hard to trust.' },
            { id: 'keep', text: 'No names, and data kept where only the research team can open it.', right: true, why: 'Sleep is a private matter. Keeping it safe keeps participants safe.' },
          ],
        },
      ],
    },
    {
      id: 'plan-stage',
      name: 'Plan',
      title: 'Write the Methods plan',
      say: { who: 'linh', text: 'All the decisions are made. Write them up as a short paragraph in your own words. You can put your earlier choices in the box and turn them into sentences.' },
      blocks: [
        {
          type: 'write',
          id: 'plan',
          label: 'My method plan',
          hint: 'Say: which design, who takes part, how they are chosen, what is measured and with what, how consent works, and one limit.',
          tips: ['Could someone else repeat this after reading it?', 'Have you said that parents and students agree?', 'What can this plan not answer?'],
          rows: 7,
          max: 900,
          insert: [
            { name: 'Design', of: 'design' },
            { name: 'Sampling', of: 'sampling' },
            { name: 'Tool', of: 'tool' },
            { name: 'Ethics', of: 'ethics' },
          ],
          rules: [
            { rule: 'cause', say: 'You used “{word}”. A one-time survey cannot show that one thing causes another.' },
            { rule: 'unlike', re: 'consent|agree', say: 'There is nothing about consent yet. Who has to agree before you hand out the form?' },
            { rule: 'short', least: 30, say: 'This has only {word} words. Someone else would need more detail to follow it.' },
          ],
          good: 'You’ve mentioned consent and avoided claiming that one thing causes another. Read your plan again. Is anything missing?',
          sample: {
            text: 'Our team will run a quantitative, cross-sectional study. We will randomly select 40 students from each of grades 10, 11 and 12. Once parents and students give consent, students will complete an anonymous questionnaire. They will report how many minutes they spend on social media before bed, give their bedtime and answer questions from a published sleep scale. Anyone may stop at any time. The study has two limitations: students report their own data and we survey them only once.',
            why: 'This gives the design, participants, tool, ethics and limits, and promises nothing the design cannot do.',
          },
          self: ['A reader knows who is asked and how they are chosen', 'The two main variables and their measures are clear', 'Consent and the right to stop are there', 'There is at least one limit'],
        },
      ],
    },
  ],
  piece: {
    title: 'Research design summary',
    name: { text: 'My Methods design' },
    rows: [
      { label: 'The plan in my own words', of: ['plan'] },
      { label: 'Approach and design', of: ['approach', 'design'] },
      { label: 'Participants and sampling', of: ['criteria', 'sampling'] },
      { label: 'Independent variable', of: ['vars/iv'] },
      { label: 'Dependent variable', of: ['vars/dv'] },
      { label: 'Control variables', of: ['vars/cv'] },
      { label: 'Measures and tool', of: ['sleep-measure', 'tool', 'items'] },
      { label: 'Ethics', of: ['ethics'] },
    ],
  },
  close: 'A good method answers the question you asked, can really be done, and harms nobody.',
};
export default mission;
