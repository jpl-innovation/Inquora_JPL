import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-report',
  tone: 'green',
  art: 'report',
  minutes: '10-15',
  real: true,
  note: 'The Table 1 and Table 2 numbers are the real results of the study. The 12-student spreadsheet and the chart use made-up practice data, not the study’s. Linh, Khôi and An are made-up characters.',
  stages: [
    {
      id: 'read',
      name: 'Read',
      title: 'Read the table that describes the data',
      say: {
        who: 'khoi',
        text: 'Before calculating anything, let us read Table 1 of the paper. It describes the students who were asked. Note: bedtime and sleep quality here are scores, not hours.',
      },
      blocks: [
        {
          type: 'read',
          id: 'table1',
          title: 'Table 1 (descriptive statistics), real data',
          text: ['T1 is the first survey, T2 the one a year later. M is the [[mean]], SD the [[standard deviation|sd]].'],
          table: {
            caption: '2,021 adolescents',
            head: ['Variable', 'M', 'SD', 'Scale or range'],
            rows: [
              ['Age, T1', '13.86', '1.25', '11 to 17'],
              ['Frequency of social media use, T1', '23.01', '8.10', '4 to 42'],
              ['Problematic use, T1', '10.25', '1.54', '9 to 18'],
              ['Bedtime (score), T1', '6.49', '2.09', '1 to 10'],
              ['Bedtime (score), T2', '7.17', '1.89', '1 to 10'],
              ['Sleep quality, T1', '3.32', '0.92', '1 to 5'],
              ['Sleep quality, T2', '3.35', '0.89', '1 to 5'],
            ],
          },
          source: 'Table 1 of the paper. The Results section also says 65.8% went to bed at 10 p.m. or later at T1, and 81.8% at T2.',
        },
        {
          type: 'ask',
          id: 'age',
          question: 'What is the average age of the participants?',
          options: [
            { id: 'sd', text: '1.25 years', why: '1.25 is the standard deviation, how spread out the ages are. The mean is in column M.' },
            { id: 'mean', text: '13.86 years', right: true, why: 'Read column M on the Age row.' },
            { id: 'max', text: '17 years', why: '17 is the oldest age in the range, not the mean.' },
          ],
        },
        {
          type: 'ask',
          id: 'spread',
          question: 'Which variable has the largest standard deviation (SD)?',
          options: [
            { id: 'age', text: 'Age', why: 'Age has a mean of 13.86 but an SD of only 1.25. Do not mix up column M and column SD.' },
            { id: 'bed', text: 'Bedtime at T1', why: 'The SD of bedtime is 2.09, and one variable is far larger.' },
            {
              id: 'freq',
              text: 'Frequency of social media use',
              right: true,
              why: 'Its SD is 8.10. But its scale is also the widest (4 to 42), so this does not prove students differ more on it than on everything else.',
            },
          ],
        },
        {
          type: 'ask',
          id: 'mean',
          question: 'What does the mean score of 23.01 for frequency tell you?',
          options: [
            {
              id: 'typical',
              text: 'A typical level for the whole group on the 4 to 42 scale.',
              right: true,
              why: 'The mean adds every score and divides by the number of students. It is a score on the scale, not a number of times or hours.',
            },
            { id: 'hours', text: 'On average each student uses it 23 hours a week.', why: 'This is a sum score from the questionnaire, not hours.' },
            {
              id: 'half',
              text: 'Exactly half of the students scored under 23.',
              why: 'The median is the middle score when you put the scores in order. The mean alone cannot tell you how many students scored below 23.',
            },
          ],
        },
        {
          type: 'ask',
          id: 'sd',
          question: 'What does the SD of 2.09 for bedtime tell you?',
          options: [
            {
              id: 'wrong',
              text: 'The measurement is wrong by about 2 points.',
              why: 'SD is not about measurement error. It is about how much the answers differ.',
            },
            {
              id: 'spread',
              text: 'Scores spread around the mean, and about 2 points is a usual distance.',
              right: true,
              why: 'On the same scale, a larger SD means scores are more spread out around the mean. A smaller SD means they cluster closer to it.',
              then: 'Now that you’ve read the table, let’s try the calculations on a small dataset of our own to see where numbers like these come from.',
            },
            {
              id: 'max',
              text: 'The latest sleeper is exactly 2.09 points above the mean.',
              why: 'The SD describes how spread out the scores are across the group. It cannot tell you how far the highest score is above the mean. The scale goes up to 10 and the mean is 6.49.',
            },
          ],
        },
      ],
    },
    {
      id: 'calculate',
      name: 'Calculate',
      title: 'Calculate in the spreadsheet',
      say: {
        who: 'an',
        text: 'We do not have the raw data of each student, so I made up a set of 12 to practise on. These numbers are not from the study. I sorted them by minutes: rows 2 to 7 use less than 60, rows 8 to 13 use 60 or more.',
      },
      blocks: [
        {
          type: 'sheet',
          id: 'sheet',
          title: 'The team’s spreadsheet',
          text: 'Type a formula in each box, starting with =, then press Enter. “Low sleep quality” here means a score of 2 or less on the 1 to 5 scale.',
          note: 'Made-up practice data (12 students), not from the study.',
          head: ['Student', 'Social media minutes a day', 'Sleep quality (1 to 5)'],
          rows: [
            ['S1', 20, 4],
            ['S2', 30, 5],
            ['S3', 35, 3],
            ['S4', 40, 4],
            ['S5', 45, 2],
            ['S6', 50, 4],
            ['S7', 70, 3],
            ['S8', 90, 2],
            ['S9', 100, 4],
            ['S10', 120, 2],
            ['S11', 150, 1],
            ['S12', 180, 3],
          ],
          cells: [
            {
              id: 'avg-low',
              label: 'Mean sleep quality score, under 60 minutes group (C2 to C7)',
              answer: 22 / 6,
              how: 'You need the mean of column C, rows 2 to 7.',
              why: 'AVERAGE adds the 6 scores and divides by 6, about 3.7 on the 1 to 5 scale.',
              slips: [
                [2.5, 'This is the group using 60 minutes or more (rows 8 to 13). This cell asks about the under 60 minutes group.'],
                [220 / 6, 'You are using column B, the minutes. The question is about the sleep quality score, in column C.'],
                [37 / 12, 'This is the mean of all 12 students. This cell asks about one group of 6 only.'],
                [22, 'This is the total, not yet divided by the number of students. Use AVERAGE for the mean.'],
              ],
            },
            {
              id: 'avg-high',
              label: 'Mean sleep quality score, 60 minutes or more group (C8 to C13)',
              answer: 2.5,
              how: 'You need the mean of column C, rows 8 to 13.',
              why: 'This group averages 2.5 points, lower than the other one.',
              slips: [
                [22 / 6, 'This is the under 60 minutes group (rows 2 to 7). This cell asks about the group using 60 minutes or more.'],
                [710 / 6, 'You are using column B, the minutes. The question is about the sleep quality score, in column C.'],
                [37 / 12, 'This is the mean of all 12 students. This cell asks about one group of 6 only.'],
                [15, 'This is the total, not yet divided by the number of students. Use AVERAGE for the mean.'],
              ],
            },
            {
              id: 'count-high',
              label: 'Students with low sleep quality (score 2 or less) in the 60 minutes or more group',
              answer: 3,
              how: 'Use COUNTIF on C8 to C13 with the condition "<=2".',
              why: 'Of the 6 students, 3 scored 2 or less. This is a frequency, the count of cases.',
              slips: [
                [1, 'This is the count for the under 60 minutes group. Count on C8 to C13.'],
                [4, 'This is both groups together. This cell asks only about the 60 minutes or more group.'],
                [5, 'Your condition also counts scores of 3. Here low means 2 or less: "<=2".'],
                [6, 'This is all 6 students in the group. Count only those who meet the condition.'],
              ],
            },
            {
              id: 'pct-high',
              label: 'Percentage with low sleep quality in the 60 minutes or more group',
              answer: 50,
              percent: true,
              how: 'Divide the number of students with low sleep quality in the group by the total number of students in that group, then multiply by 100.',
              why: '3 out of 6 is 50%. The number underneath is the size of that group.',
              slips: [
                [25, 'You divided by 12, which counts both groups. To find the percentage for one group, divide the number of students with low sleep quality by the total number in that group.'],
                [100 / 6, 'This is the under 60 minutes group (rows 2 to 7). This cell asks about the group using 60 minutes or more.'],
                [100 / 3, 'This is the percentage for all 12 students. This cell asks about one group.'],
                [3, 'This is only the count. Divide by 6, then multiply by 100.'],
              ],
            },
            {
              id: 'pct-low',
              label: 'Percentage with low sleep quality in the under 60 minutes group',
              answer: 100 / 6,
              percent: true,
              how: 'Do the same as the cell above, but with C2 to C7.',
              why: '1 out of 6, about 16.7%. Now the two percentages can be compared.',
              slips: [
                [50, 'This is the group using 60 minutes or more (rows 8 to 13). This cell asks about the under 60 minutes group.'],
                [100 / 12, 'You divided by 12, both groups. Divide by the size of this group.'],
                [100 / 3, 'This is the percentage for all 12 students. This cell asks about one group.'],
                [1, 'This is only the count. Divide by 6, then multiply by 100.'],
              ],
            },
            {
              id: 'median',
              label: 'Median minutes a day for all 12 students',
              answer: 60,
              how: 'Put the values in order from smallest to largest. The median is the middle value. If there are two middle values, take their mean. Use MEDIAN on B2 to B13.',
              why: 'Half the students spend less than 60 minutes a day on social media and half spend more. A few students spend much longer on it, which pulls the mean up to 77.5 minutes.',
              slips: [[77.5, 'This is the mean, not the median.'], [180, 'This is the largest value.'], [20, 'This is the smallest value.']],
            },
          ],
        },
      ],
    },
    {
      id: 'compare',
      name: 'Compare',
      title: 'Compare groups and read the real results',
      say: { who: 'linh', text: 'You’ve done the calculations for both groups. Now let’s see what we can say about the results, then look at the study’s findings in Table 2.' },
      blocks: [
        {
          type: 'ask',
          id: 'groups',
          question: 'In the made-up set, 16.7% of the under 60 minutes group and 50% of the 60 or more group have low sleep quality. Which sentence is right?',
          options: [
            {
              id: 'cause',
              text: 'Using social media over 60 minutes makes sleep quality drop.',
              why: 'Comparing two groups does not show what causes what. Perhaps poor sleepers use it more, or something else is behind both.',
            },
            {
              id: 'seen',
              text: 'Among these 12 students, the longer use group has a higher share with low sleep quality.',
              right: true,
              why: 'It stops at what the data show and says they are about these 12.',
            },
            {
              id: 'all',
              text: 'One in every two students who use it over 60 minutes sleeps badly.',
              why: '6 made-up students do not represent all students.',
            },
          ],
        },
        {
          type: 'read',
          id: 'table2',
          title: 'Table 2, real results',
          rows: [
            ['Frequency T1 and bedtime T2', '[[β|beta]] = 0.14, [[p|p-value]] < 0.001'],
            ['Problematic use T1 and bedtime T2 (on its own)', 'β = 0.07, p < 0.01'],
            ['Frequency T1 and sleep quality T2', 'β = −0.04, not [[statistically significant|significant]]'],
          ],
          source: 'Results 3.3, Table 2',
        },
        {
          type: 'ask',
          id: 'beta',
          question: 'What does the positive β = 0.14 mean here?',
          options: [
            {
              id: 'direction',
              text: 'More frequent use at T1 goes with a later bedtime score at T2.',
              right: true,
              why: 'Here, a positive β means students who used social media more often at T1 tended to go to bed later at T2. The value of 0.14 suggests a weak link.',
            },
            {
              id: 'percent',
              text: '14% of students go to bed late because of social media.',
              why: 'β is not a share of people, and it says nothing about cause.',
            },
            {
              id: 'good',
              text: 'Social media has a good effect, because the number is positive.',
              why: '“Positive” is only the direction: a higher score here means a later bedtime, not a better one.',
            },
          ],
        },
        {
          type: 'ask',
          id: 'pvalue',
          question: 'What does p < 0.001 tell you?',
          options: [
            {
              id: 'big',
              text: 'The link is very strong and very important.',
              why: 'A small p-value does not mean the link is strong. With over two thousand students, even a weak link can give a very small p-value.',
            },
            { id: 'proof', text: 'Social media is certainly the cause.', why: 'p does not test for cause.' },
            {
              id: 'chance',
              text: 'If there were really no link, a result like this would rarely come by chance.',
              right: true,
              why: 'If there were no link, a result this extreme or more extreme would be very unlikely. The p-value does not tell you how strong the link is.',
            },
          ],
        },
      ],
    },
    {
      id: 'chart',
      name: 'Chart',
      title: 'Choose and build a chart',
      say: { who: 'khoi', text: 'A good chart lets readers see a difference in seconds. Choose the chart type first, then we’ll build it.' },
      blocks: [
        {
          type: 'ask',
          id: 'which',
          question: 'Which type of chart is best for comparing the mean sleep quality of four groups of students?',
          options: [
            { id: 'line', text: 'Line graph', why: 'A line suits things that change continuously or over time. Four separate groups do not.' },
            { id: 'pie', text: 'Pie chart', why: 'Four means do not add up to one whole.' },
            { id: 'bar', text: 'Bar chart', right: true, why: 'One bar per group, and the heights compare at a glance.' },
          ],
        },
        {
          type: 'chart',
          id: 'chart',
          title: 'Draw a chart from your results',
          text: 'Show how the percentage of students with low sleep quality differs between the two groups. The chart updates as you make each choice, even if you pick an unsuitable option. There’s only one data series, so the chart needs no legend.',
          made: 'Made-up data',
          table: {
            caption: 'Made-up data after calculating',
            head: ['Group', 'Students', 'With low quality', 'Share with low quality', 'Mean minutes'],
            rows: [['Under 60 minutes', '6', '1', '16.7%', '36.7'], ['60 minutes or more', '6', '3', '50%', '118.3']],
          },
          noScatter: 'A scatter plot needs two numbers for each person. Here there is one number per group.',
          fields: [
            {
              id: 'type',
              label: 'Chart type',
              options: [
                { id: 'bar', text: 'Bar chart', right: true, why: 'Two separate groups: bars show at once which is higher.' },
                {
                  id: 'line',
                  text: 'Line graph',
                  why: 'The line suggests something runs smoothly between the two groups. There are only two separate groups.',
                },
                {
                  id: 'pie',
                  text: 'Pie chart',
                  why: '16.7% and 50% belong to two different groups and do not add up to one whole. Look at the percentages in the key: they are no longer the low quality rates.',
                },
                { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers for each person. Here there is one number per group.' },
              ],
            },
            {
              id: 'x',
              label: 'Data on the horizontal axis',
              options: [
                {
                  id: 'name',
                  text: 'Each student’s name',
                  why: 'A percentage is for a whole group, not for one student.',
                  none: 'With single students there is no percentage to draw: a percentage belongs to a group.',
                },
                {
                  id: 'group',
                  text: 'Group by social media time',
                  right: true,
                  why: 'Exactly what you want to compare: the two groups.',
                  labels: ['Under 60 min', '60 min or more'],
                },
              ],
            },
            {
              id: 'y',
              label: 'Data on the vertical axis',
              options: [
                {
                  id: 'count',
                  text: 'Number with low quality',
                  why: 'The groups are equal here so it looks like the share, but with unequal groups a count misleads. The story is about the share.',
                  values: [1, 3],
                },
                {
                  id: 'share',
                  text: 'Share with low quality (%)',
                  right: true,
                  why: 'A share can be compared across groups, and it matches the story.',
                  values: [16.7, 50],
                },
                { id: 'minutes', text: 'Mean minutes used', why: 'Minutes are what split the groups, not a result about sleep.', values: [36.7, 118.3] },
              ],
            },
            {
              id: 'base',
              label: 'The vertical axis starts at',
              options: [
                { id: '10', text: '10', why: 'Cutting at 10 makes the second bar about six times the first, though 50% is only three times 16.7%.' },
                { id: '0', text: '0', right: true, why: 'From 0, the height of each bar matches its number.' },
              ],
            },
            {
              id: 'title',
              label: 'Title',
              options: [
                {
                  id: 'cause',
                  text: 'Social media makes students sleep badly',
                  why: 'This title claims a cause. The data only show that two groups differ.',
                },
                {
                  id: 'clear',
                  text: 'Percentage of students with low sleep quality by time spent on social media',
                  right: true,
                  why: 'It says what was measured and in which group, without drawing conclusions for the reader.',
                },
                { id: 'plain', text: 'Chart 1', why: 'This title does not say what the chart is about.' },
              ],
            },
            {
              id: 'xname',
              label: 'Horizontal axis label',
              options: [
                { id: 'full', text: 'Social media time a day (minutes)', right: true, why: 'It names what was measured and the unit.' },
                { id: 'short', text: 'Group', why: 'Grouped by what? The reader cannot tell.' },
                { id: 'none', text: '(leave empty)', why: 'Without a label nobody knows what the two bars are.', blank: true },
              ],
            },
            {
              id: 'yname',
              label: 'Vertical axis label',
              options: [
                { id: 'short', text: 'Percent', why: 'A percentage of what? Be specific.' },
                { id: 'none', text: '(leave empty)', why: 'The reader will not know what the numbers measure.', blank: true },
                { id: 'full', text: 'Students in the group with low sleep quality (%)', right: true, why: 'Complete: who, what, and the unit.' },
              ],
            },
            {
              id: 'source',
              label: 'Source line',
              options: [
                {
                  id: 'paper',
                  text: 'van den Eijnden et al., 2021',
                  why: 'That article does not contain these numbers. Putting their names on made-up data is a false source.',
                },
                {
                  id: 'practice',
                  text: 'Made-up practice data, n = 12',
                  right: true,
                  why: 'It tells honestly where the data come from and how many people.',
                },
                { id: 'none', text: '(no source)', why: 'Without a source the reader cannot check anything.', blank: true },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'interpret',
      name: 'Interpret',
      title: 'Write the interpretation',
      say: {
        who: 'linh',
        text: 'Last step: write a few sentences for the chart. Give the main pattern, how much the two groups differ, and how far the data let us go.',
      },
      blocks: [
        {
          type: 'write',
          id: 'interpretation',
          label: 'Your reading of the chart',
          hint: 'Two to four sentences. Remember to say the data are made up.',
          tips: ['Which group is higher, and by how much?', 'Does any word say one thing causes the other?', 'What else could affect sleep?'],
          rows: 4,
          max: 600,
          rules: [
            {
              rule: 'cause',
              say: 'The word “{word}” claims a cause. The data may show that two things go together, not that one brings about the other. Other things affect sleep too.',
            },
            { rule: 'unlike', re: 'made[- ]up|practice|invented', say: 'Say that the data are made up, so nobody takes them for a real result.' },
            { rule: 'unlike', re: '\\d', say: 'There is no number yet. Readers need to know how much the groups differ.' },
            { rule: 'short', least: 15, say: 'Only {word} words so far. Add the pattern, the difference and a limit.' },
          ],
          good: 'No common problem found. Read it again: would a friend who has not seen the chart follow it?',
          sample: {
            text: 'In this made-up dataset of 12 students, 50% of those who used social media for 60 minutes or more a day had low sleep quality, compared with 16.7% of those who used it for under 60 minutes a day. Low sleep quality was more common in the group that spent longer on social media, but the data cannot tell us why. The sample is too small to generalise the results to other students.',
            why: 'It gives both numbers, says the data are made up, and states the limits.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'Data analysis worksheet',
    name: { text: 'Sleep analysis' },
    rows: [
      { label: 'My interpretation', of: ['interpretation'] },
      { label: 'My calculations on the made-up data', of: ['sheet'] },
      { label: 'My chart', of: ['chart'] },
      { label: 'Comparing the two groups', of: ['groups'] },
      { label: 'What a positive β in Table 2 means', of: ['beta'] },
    ],
  },
  close: 'Getting the calculations right is one job; saying only what the numbers allow is another.',
};
export default mission;
