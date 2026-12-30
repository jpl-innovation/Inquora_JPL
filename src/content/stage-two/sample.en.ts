import type { Part } from './sample.ts';

export { sampleData } from './sample.ts';
export type { Part } from './sample.ts';

export const sampleNames = { x: 'Minutes on social media before bed', y: 'Sleep quality (1 to 10)' };

/** A short report written for practice from the numbers above. Replace it with a real one once its authors have agreed. */
export const report = {
  title: 'Social Media Use Before Bedtime and Sleep Quality Among Grade 10 Students',
  byline: 'A made-up report, written for reading practice',
  parts: [
    {
      id: 'introduction', name: 'Introduction', vi: 'the opening',
      text: ['Many students use their phones right up until bedtime. If this habit is linked to poor sleep, schools could help students make one small change.', 'This report answers the question: How is social media use before bedtime related to sleep quality among Grade 10 students?'],
      role: 'Tells the reader what the problem is and why it is worth studying.',
      needs: ['The problem, told briefly', 'Why it matters, and to whom', 'Research question'],
      notice: 'The question comes at the end, once the reader understands why it matters.',
    },
    {
      id: 'literature', name: 'Literature Review', vi: 'what others found',
      text: ['Students who use social media heavily before bed tend to sleep worse (Nguyễn & Trần, 2024). In another survey, 46% of respondents had gone to sleep later than planned because of messages and notifications (Institute for Youth Surveys, 2023). In addition, one book argues that school start times and study pressure also play a part (Lê, 2009).', 'None of the studies I read focused specifically on Grade 10 students. This report looks at that group.'],
      role: 'Shows what others already know, and where this study stands.',
      needs: ['What the sources agree on', 'Where they differ', 'Research Gap: what earlier studies have yet to explain fully', 'An in-text citation for every borrowed idea'],
      notice: 'The writer groups three sources by idea, instead of summarising them one by one. The second-to-last sentence identifies the Research Gap. The last sentence names the group this study focuses on.',
    },
    {
      id: 'methodology', name: 'Methodology', vi: 'how it was done',
      text: ['24 Grade 10 students at one school, chosen by convenience sampling, filled in an anonymous questionnaire every day for one week. Each student noted the minutes they spent on social media before bed and rated their sleep from 1 (very poor) to 10 (very good). The report uses each student’s average for the week.', 'Parents and students were told the aim and gave consent before the survey. Students could stop at any time.'],
      role: 'Gives enough detail for others to repeat it and judge whether it was done well.',
      needs: ['Who was asked, how many, and how they were chosen', 'Which tool was used', 'Which steps were followed', 'How people taking part were protected'],
      notice: 'This section tells readers that only 24 students from one school took part. That helps readers judge whether the findings might apply to other groups.',
    },
    {
      id: 'results', name: 'Results', vi: 'what was found',
      text: ['The average sleep score was 7.7 for students who spent under 40 minutes on social media, 6.3 for those who spent 40 to under 80 minutes and 4.8 for those who spent 80 minutes or more.', 'On the chart, the dots go down to the right: longer use often goes with a lower sleep score.'],
      role: 'Gives what the data shows, without explaining yet.',
      needs: ['The main numbers', 'A table or chart', 'One sentence describing the trend'],
      notice: 'Only numbers and description. No words like “because” or “makes”.',
    },
    {
      id: 'discussion', name: 'Discussion', vi: 'what it means',
      text: ['The results match the sources I read. However, this survey does not show whether social media causes poor sleep. Maybe students who cannot sleep are the ones who stay on their phones longer.', 'Students may have misremembered how long they spent on social media. The 24 students surveyed may not represent the whole school.'],
      role: 'Explains what the results mean, and says clearly what their limits are.',
      needs: ['How the results answer the question', 'Comparison with the sources read', 'Another possible explanation', 'Limitations'],
      notice: 'The writer offers the opposite explanation too. That makes the work more trustworthy, not weaker.',
    },
    {
      id: 'conclusion', name: 'Conclusion', vi: 'the answer',
      text: ['In this group of students, those who spent longer on social media before bed tended to rate their sleep lower. The next step is to survey students at more schools and use phone records to measure social media time instead of asking students to remember.'],
      role: 'Answers the question one last time, very briefly.',
      needs: ['The answer to the research question', 'No more than the evidence shows', 'What to do next'],
      notice: 'The conclusion only speaks about “this group of students”, not about all students.',
    },
  ] satisfies Part[],
};

/** The same study as a poster. */
export const poster = {
  areas: [
    { id: 'title', name: 'Title', vi: 'the headline', text: ['More scrolling before bed, worse sleep?'], role: 'Stops people who are walking past.', needs: ['Readable from three metres away', 'Says the most interesting thing, not just the topic'], notice: 'The poster title is shorter than the report title, and it is a question.' },
    { id: 'aim', name: 'Research Question', vi: 'what you ask', text: ['How is social media use before bedtime related to sleep quality among Grade 10 students?'], role: 'Tells viewers what this study answers.', needs: ['One sentence, the same as in the report'], notice: 'The report’s whole introduction is cut down to one question.' },
    { id: 'method', name: 'Methods', vi: 'what was done', text: ['24 Grade 10 students, convenience sample', 'Anonymous questionnaire, one week', 'Students noted their minutes and rated sleep from 1 to 10'], role: 'Helps viewers judge how reliable the findings are by showing how you collected the data.', needs: ['Who, how many, and how', 'Bullet points, not paragraphs'], notice: 'Three lines. Anyone who wants more will ask you.' },
    { id: 'results', name: 'Results', vi: 'what was found', text: ['80 minutes or more: 4.8 points', 'Under 40 minutes: 7.7 points'], role: 'The most important part of the poster, so it takes the most space.', needs: ['One clear chart with both axes labelled', 'One or two numbers to remember'], notice: 'The chart is the largest item on the poster and sits in the centre. It draws your eye first.' },
    { id: 'conclusion', name: 'Conclusion', vi: 'the answer', text: ['In this group, students who spent longer on social media before bed tended to rate their sleep lower. The survey cannot show whether one caused the other.'], role: 'Leaves viewers with one thing to take away.', needs: ['One or two sentences', 'One limitation, told honestly'], notice: 'The limitation is right on the poster, without waiting for a judge to ask.' },
    { id: 'references', name: 'References', vi: 'sources used', text: ['Nguyễn, M. A., & Trần, T. H. (2024). Social media use before bedtime and the sleep quality of high school students. Journal of School Sleep.', 'Lê, Q. V. (2009). Teenage sleep. Crescent Moon Press.'], role: 'Shows that the work builds on what already exists.', needs: ['A few main sources, in small print', 'Matching the report'], notice: 'This is the smallest print on the poster, placed at the end.' },
  ] satisfies Part[],
};
