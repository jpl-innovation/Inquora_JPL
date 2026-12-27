import type { Clue, Craap, Source, SourceGroup, SourceId } from '../../lib/types.ts';
import { sources as vi } from './sources.ts';

export { CRAAP, question } from './sources.ts';

// Every source here is made up for practice, and the page says so. One for each type in the team's plan.
// Ratings, order, year and rank come from the Vietnamese file, so the two can never disagree.

export const craap: Record<Craap, { name: string; vi: string; ask: string }> = {
  currency: { name: 'Currency', vi: 'how up to date', ask: 'Is the information still true today?' },
  relevance: { name: 'Relevance', vi: 'how well it fits', ask: 'Does this source help answer the research question?' },
  authority: { name: 'Authority', vi: 'who is behind it', ask: 'Who wrote it, who published it, and do they know the field?' },
  accuracy: { name: 'Accuracy', vi: 'can you check it', ask: 'Is there evidence you can check?' },
  purpose: { name: 'Purpose', vi: 'why it was written', ask: 'Was it written to inform, to persuade or to sell?' },
};

export const groups: Record<SourceGroup, string> = {
  academic: 'Academic sources',
  institutional: 'Institutional sources',
  general: 'General sources',
};

type Words = Pick<Clue, 'text' | 'found' | 'why'>;
type Page = Pick<Source, 'kind' | 'title' | 'publisher' | 'strength' | 'limit' | 'use'> & { clues: Record<Craap, Words> };

const english = (id: SourceId, { clues, ...page }: Page): Source => ({
  ...vi[id],
  ...page,
  clues: Object.fromEntries(Object.entries(vi[id].clues).map(([key, clue]) => [key, { ...clue, ...clues[key as Craap] }])) as Record<Craap, Clue>,
});

export const sources: Record<SourceId, Source> = {
  journal: english('journal', {
    kind: 'Journal article',
    title: 'Social media use before bedtime and sleep quality among high school students',
    publisher: 'Journal of School Sleep',
    clues: {
      authority: {
        text: 'Nguyễn Minh An and Trần Thu Hà, Psychology lecturers, Hoa Phượng University. Two expert reviewers read the article before it was published.',
        found: 'The authors teach in the right field. Other experts read the article before it came out.',
        why: 'The authors have relevant expertise and the article passed peer review. These are strong signs.',
      },
      currency: {
        text: 'Published in May 2024',
        found: 'The article is only a few years old, from a time when students were already used to social media.',
        why: 'The article is still new for this topic, so there is no reason to rate it low.',
      },
      relevance: {
        text: 'The article looks at how social media use in the hour before bedtime is related to the sleep quality of students in Grades 10 to 12.',
        found: 'The study looks at the same habit, sleep outcome and group of students as your research question.',
        why: 'This source covers the factor, the result and the group that the question needs.',
      },
      accuracy: {
        text: '412 students at three schools in one city filled in a questionnaire. The questionnaire and 38 references are printed at the end.',
        found: 'You can check the data and the survey method. The students answered the questions themselves, and they all came from one city.',
        why: 'Readers can see the method and the references. Surveying only one city is a weak point, but the article is still valuable.',
      },
      purpose: {
        text: 'The study was paid for by the university. The authors say they have no personal interest in the results.',
        found: 'The article reports the results and has nothing for sale.',
        why: 'The article is written to inform and says clearly where the money came from.',
      },
    },
    strength: 'It covers exactly what the question needs, and shows readers how the study was done.',
    limit: 'It surveyed only one city, and has not proved that one thing causes the other.',
    use: 'give the main evidence',
  }),
  report: english('report', {
    kind: 'Organisation report',
    title: 'Young People and Digital Devices: A Survey Report',
    publisher: 'Institute for Youth Surveys',
    clues: {
      authority: {
        text: 'The Institute’s survey team. Page 2 gives each person’s name and job title.',
        found: 'You know which organisation did it, who did it and what their jobs are.',
        why: 'The organisation specialises in surveys and names the people who did the work.',
      },
      currency: {
        text: 'Surveyed in 2022, published in 2023',
        found: 'The data is only a few years old.',
        why: 'The data is still fairly new for this topic.',
      },
      relevance: {
        text: 'A 60-page report on phones, the internet and games. One page asks about bedtime. The people who answered are 15 to 24 years old.',
        found: 'The report says little about sleep and covers a broader age range than high school students.',
        why: 'This source only covers part of the question: one page on bedtime, and many of the people surveyed are no longer students.',
      },
      accuracy: {
        text: 'The appendix explains how 5,200 people in 12 provinces were chosen and prints every question.',
        found: 'Many people answered, the method is clear, and you can check it.',
        why: 'The appendix shows you how people were chosen and what they were asked.',
      },
      purpose: {
        text: 'The report was sponsored by a phone company.',
        found: 'The report shares survey data. The phone company that funded it has a stake in the topic.',
        why: 'Sponsorship does not mean it is wrong. But a phone company has an interest in this topic, so read it more carefully.',
      },
    },
    strength: 'It surveyed many people and explains the method clearly.',
    limit: 'The survey covers too broad an age range. Only one page deals with sleep, and a phone company funded the report.',
    use: 'show the wider picture',
  }),
  website: english('website', {
    kind: 'Personal website',
    title: 'I quit social media for 7 days and slept so much better!',
    publisher: 'saodem.example',
    clues: {
      authority: {
        text: 'Written by Sao Đêm, “a lover of sleep”',
        found: 'Only a nickname. You do not know who wrote it or what they know about sleep.',
        why: 'A nickname does not tell you who is responsible for the post.',
      },
      currency: {
        text: 'Updated in March 2026',
        found: 'The post is very new.',
        why: 'The post is very new. A source that is weak in other ways can still be strong here.',
      },
      relevance: {
        text: 'I quit social media for seven days and wrote down how I slept. I am 27 and have a job.',
        found: 'The right topic, but only one person, and not a student.',
        why: 'The post is on topic, but one working adult cannot speak for high school students.',
      },
      accuracy: {
        text: '“90% of students lose sleep because of social media, everyone knows that!”',
        found: 'There is a number, but no source for it, so you cannot check it.',
        why: 'A number with no source is not evidence, however sure it sounds.',
      },
      purpose: {
        text: 'At the end of the post, readers can use the code SAODEM for a discount on a sleep app.',
        found: 'The post leads readers to something for sale.',
        why: 'The writer gains if you believe you are sleeping badly.',
      },
    },
    strength: 'Very new and on the right topic.',
    limit: 'The writer uses a nickname. The post gives no source for the figure and promotes an app.',
    use: 'suggest what to look into, not as evidence',
  }),
  book: english('book', {
    kind: 'Specialised book',
    title: 'Teenage Sleep',
    publisher: 'Trăng Khuyết Press',
    clues: {
      authority: {
        text: 'Doctor Lê Quang Vinh, twenty years of treating sleep problems',
        found: 'The author has worked for many years in the field of sleep.',
        why: 'The author specialises in sleep.',
      },
      currency: {
        text: 'Published in 2009, no new edition',
        found: 'The book is more than fifteen years old. The way students use phones is very different now.',
        why: 'The basic knowledge about sleep may still be useful. But for a question about social media, this book is outdated.',
      },
      relevance: {
        text: 'Nine chapters on sleep cycles, dreams and school start times. No chapter on social media.',
        found: 'It is about students’ sleep, but social media is missing completely.',
        why: 'A good book can still fail to answer your question. Here half of the question is missing: social media.',
      },
      accuracy: {
        text: 'Each chapter ends with a list of studies that readers can look up.',
        found: 'It has references, so you can check it.',
        why: 'Every chapter shows you where to look things up.',
      },
      purpose: {
        text: 'Preface: this book is for parents and teachers who want to understand children’s sleep.',
        found: 'The book aims to explain sleep. The only thing for sale is the book itself.',
        why: 'The book aims to explain, and the author says clearly who it is for.',
      },
    },
    strength: 'The author is an expert and explains the basics of sleep carefully.',
    limit: 'It is old, and says nothing about social media.',
    use: 'explain the basics of sleep',
  }),
  news: english('news', {
    kind: 'Online news article',
    title: 'Why is your child dozing off in class?',
    publisher: 'School Beat News',
    clues: {
      authority: {
        text: 'Phạm Hải Yến, education reporter',
        found: 'You know who wrote it. The writer knows about schools, but is not a sleep specialist.',
        why: 'The article names the reporter, and the newspaper takes responsibility for the story. The reporter specialises in education, not sleep.',
      },
      currency: {
        text: 'Published on 12 November 2025',
        found: 'The article is very new.',
        why: 'The article is very new.',
      },
      relevance: {
        text: 'The article tells the story of three students who often doze off. Phones are one of many reasons mentioned.',
        found: 'The article is about the right students, but it only mentions social media briefly.',
        why: 'The article is about sleepy students and does not look closely at social media before bedtime.',
      },
      accuracy: {
        text: 'The article quotes two parents and a doctor, and mentions “a recent study” without naming it.',
        found: 'Only a few stories. You cannot look up the study it mentions.',
        why: 'Three stories are not enough evidence, and you cannot look up a study with no name.',
      },
      purpose: {
        text: 'Written for parents, with a question as the headline to attract readers.',
        found: 'The article aims to inform readers and attract clicks.',
        why: 'The article aims to inform, but the headline shows that it also needs to attract readers.',
      },
    },
    strength: 'New, easy to understand, and shows the problem in class.',
    limit: 'Only a few stories, and the study it mentions is not named.',
    use: 'understand the background and decide what to look up next',
  }),
};
export const sourceList = Object.values(sources);
