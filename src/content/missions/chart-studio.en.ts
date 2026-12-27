import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-poster',
  tone: 'sky',
  art: 'poster',
  minutes: '10-15',
  real: false,
  note: 'All data in this mission are made up for practice. Linh, Khôi and An are made-up characters.',
  stages: [
    {
      id: 'choose',
      name: 'Choose',
      title: 'Each set of data, its own chart',
      say: {
        who: 'an',
        text: 'We are making a poster about sleep. I have six made-up data sets to practise on. For the first three, ask what the reader needs to see.',
      },
      blocks: [
        {
          type: 'read',
          id: 'd1',
          title: 'Data set 1',
          table: {
            caption: 'Made-up data, set 1',
            head: ['Screen time before sleep', 'Mean sleep (hours a night)'],
            rows: [['Under 30 minutes', '7.4'], ['30 to 60 minutes', '6.8'], ['Over 60 minutes', '5.9']],
          },
        },
        {
          type: 'ask',
          id: 'q1',
          question: 'Which form compares the sleep of the three groups?',
          options: [
            { id: 'bar', text: 'Bar chart', right: true, why: 'Comparing values across separate groups: bars do this most clearly.' },
            { id: 'line', text: 'Line graph', why: 'A connecting line suggests order or continuity. Do these data have that?' },
            { id: 'pie', text: 'Pie chart', why: 'Three mean hours do not add up to any whole.' },
            { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers measured on each person.' },
          ],
        },
        {
          type: 'read',
          id: 'd2',
          title: 'Data set 2',
          table: {
            caption: 'Made-up data, n = 120',
            head: ['Main activity on the device', 'Students'],
            rows: [['Social media', '54'], ['Video', '36'], ['Messaging', '18'], ['Study', '12']],
          },
        },
        {
          type: 'ask',
          id: 'q2',
          question: 'Which form shows what share of the whole each activity takes?',
          options: [
            { id: 'bar', text: 'Bar chart', why: 'Bars compare the four numbers but do not show them as parts of one whole.' },
            { id: 'line', text: 'Line graph', why: 'A connecting line suggests order or continuity. Do these data have that?' },
            { id: 'pie', text: 'Pie chart', right: true, why: 'The four parts add up to exactly 120 students, that is 100%.' },
            { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers measured on each person.' },
          ],
        },
        {
          type: 'read',
          id: 'd3',
          title: 'Data set 3',
          table: {
            caption: 'Made-up data, set 3',
            head: ['Day', 'Mean screen minutes'],
            rows: [['Monday', '48'], ['Tuesday', '50'], ['Wednesday', '52'], ['Thursday', '55'], ['Friday', '70'], ['Saturday', '85'], ['Sunday', '65']],
          },
        },
        {
          type: 'ask',
          id: 'q3',
          question: 'Which form shows how the minutes change across the week?',
          options: [
            { id: 'bar', text: 'Bar chart', why: 'Bars suit comparing groups, but they are not the best choice for this goal.' },
            { id: 'line', text: 'Line graph', right: true, why: 'Days come in time order, and a line shows the rises and falls.' },
            { id: 'pie', text: 'Pie chart', why: 'Each day’s mean minutes is not a share of a whole you want to show.' },
            { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers measured on each person.' },
          ],
        },
      ],
    },
    {
      id: 'harder',
      name: 'Harder',
      title: 'Three harder data sets',
      say: { who: 'khoi', text: 'The other three are easier to get wrong. Check the units, and whether the numbers add up to one whole.' },
      blocks: [
        {
          type: 'read',
          id: 'd4',
          title: 'Data set 4',
          table: {
            caption: 'A different made-up sample, 12 students',
            head: ['Student', 'Screen minutes', 'Hours of sleep'],
            rows: [
              ['1', '10', '7.8'],
              ['2', '20', '7.5'],
              ['3', '25', '7.6'],
              ['4', '35', '7.1'],
              ['5', '40', '6.9'],
              ['6', '50', '6.7'],
              ['7', '55', '6.8'],
              ['8', '70', '6.2'],
              ['9', '80', '6.0'],
              ['10', '95', '5.8'],
              ['11', '110', '5.5'],
              ['12', '120', '5.4'],
            ],
          },
        },
        {
          type: 'ask',
          id: 'q4',
          question: 'Which form shows the relation between screen minutes and hours of sleep?',
          options: [
            { id: 'bar', text: 'Bar chart', why: 'Bars suit comparing groups, but they are not the best choice for this goal.' },
            { id: 'line', text: 'Line graph', why: 'Joining students with a line suggests one leads to the next. Each student is a separate point.' },
            { id: 'pie', text: 'Pie chart', why: 'A pie chart only works when the parts add up to one whole.' },
            { id: 'scatter', text: 'Scatter plot', right: true, why: 'Both variables are numbers and each dot is one student.' },
          ],
        },
        {
          type: 'read',
          id: 'd5',
          title: 'Data set 5',
          table: {
            caption: 'Made-up data, set 5',
            head: ['Screen time before sleep', 'Students', 'Mean hours of sleep', 'Share with poor sleep'],
            rows: [['Under 30 minutes', '10', '7.4', '20%'], ['30 to 60 minutes', '14', '6.8', '35.7%'], ['Over 60 minutes', '8', '5.9', '62.5%']],
          },
        },
        {
          type: 'ask',
          id: 'q5',
          question: 'Readers need to look up all three measures for each group exactly. Which form?',
          options: [
            { id: 'bar', text: 'Bar chart', why: 'Bars need one shared axis. People, hours and percent cannot share one.' },
            { id: 'line', text: 'Line graph', why: 'A connecting line suggests order or continuity. Do these data have that?' },
            {
              id: 'table',
              text: 'Table',
              right: true,
              why: 'Three measures with different units (people, hours, percent) to be read exactly: a table does it best.',
            },
            { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers measured on each person.' },
          ],
        },
        {
          type: 'read',
          id: 'd6',
          title: 'Data set 6',
          table: {
            caption: 'Made-up data, set 6',
            head: ['Screen time before sleep', 'Share with poor sleep'],
            rows: [['Under 30 minutes', '20%'], ['30 to 60 minutes', '35.7%'], ['Over 60 minutes', '62.5%']],
          },
        },
        {
          type: 'ask',
          id: 'q6',
          question: 'Which form compares the share with poor sleep across the three groups?',
          options: [
            {
              id: 'bar',
              text: 'Bar chart',
              right: true,
              why: 'The three shares belong to three different groups and do not add to 100%, so use bars.',
            },
            { id: 'line', text: 'Line graph', why: 'A connecting line suggests order or continuity. Do these data have that?' },
            { id: 'pie', text: 'Pie chart', why: '20%, 35.7% and 62.5% add up to over 100%: each is worked out on its own group.' },
            { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers measured on each person.' },
          ],
        },
      ],
    },
    {
      id: 'build',
      name: 'Build',
      title: 'Build an honest chart',
      say: {
        who: 'linh',
        text: 'Now the chart that goes on the poster. Every part is empty. Try the choices you doubt, too, and watch how the drawing changes.',
      },
      blocks: [
        {
          type: 'chart',
          id: 'chart',
          title: 'Chart Builder: a chart for the poster',
          text: 'The task: for the Results part of the poster, how does mean sleep differ across the three screen time groups? The drawing follows your choices, even poor ones.',
          made: 'Made-up data',
          table: {
            caption: 'Made-up data for the three groups',
            head: ['Screen time before sleep', 'Students', 'Mean hours of sleep', 'Share with poor sleep'],
            rows: [['Under 30 minutes', '10', '7.4', '20%'], ['30 to 60 minutes', '14', '6.8', '35.7%'], ['Over 60 minutes', '8', '5.9', '62.5%']],
          },
          noScatter: 'A scatter plot cannot be drawn: the table has numbers for three groups, not a pair of numbers for each student.',
          fields: [
            {
              id: 'type',
              label: 'Chart type',
              options: [
                { id: 'bar', text: 'Bar chart', right: true, why: 'Three separate groups: compare the bar heights.' },
                { id: 'line', text: 'Line graph', why: 'A connecting line suggests order or continuity. Do these data have that?' },
                { id: 'pie', text: 'Pie chart', why: 'A pie chart only works when the parts add up to one whole.' },
                { id: 'scatter', text: 'Scatter plot', why: 'A scatter plot needs two numbers for each student. Here there are only group numbers.' },
              ],
            },
            {
              id: 'x',
              label: 'Data for the X axis (horizontal)',
              options: [
                {
                  id: 'grade',
                  text: 'School grade',
                  why: 'The question is not about grade, and the table has none.',
                  none: 'The table has no data by grade, so nothing can be drawn.',
                },
                {
                  id: 'time',
                  text: 'Screen time group',
                  right: true,
                  why: 'This is what splits the groups, in order from least to most.',
                  labels: ['Under 30', '30 to 60', 'Over 60'],
                },
                {
                  id: 'day',
                  text: 'Day of the week',
                  why: 'The question compares groups, not days.',
                  none: 'The table has no data by day, so nothing can be drawn.',
                },
              ],
            },
            {
              id: 'y',
              label: 'Data for the Y axis (vertical)',
              options: [
                { id: 'count', text: 'Number of students', why: 'The chart would show which group is bigger, not who sleeps more.', values: [10, 14, 8] },
                {
                  id: 'poor',
                  text: 'Share with poor sleep',
                  why: 'Another result worth drawing, but the question asks for mean hours.',
                  values: [20, 35.7, 62.5],
                },
                { id: 'hours', text: 'Mean hours of sleep', right: true, why: 'Exactly what the question compares.', values: [7.4, 6.8, 5.9] },
              ],
            },
            {
              id: 'base',
              label: 'The Y axis starts at',
              options: [
                { id: '0', text: '0', right: true, why: 'Bar height is in true proportion to the hours.' },
                { id: '5', text: '5', why: 'Cut at 5, the 7.4 bar is nearly three times the 5.9 bar, though the groups differ by only 1.5 hours.' },
              ],
            },
            {
              id: 'title',
              label: 'Title',
              options: [
                { id: 'cause', text: 'Phones rob students of sleep', why: 'The title claims a cause that the data do not show.' },
                {
                  id: 'clear',
                  text: 'Mean sleep by phone time before bed',
                  right: true,
                  why: 'It says what was measured and how it is split, without concluding for the reader.',
                },
                { id: 'plain', text: 'Chart 1', why: 'Someone at the poster cannot tell what it is about.' },
              ],
            },
            {
              id: 'xname',
              label: 'X axis label',
              options: [
                { id: 'short', text: 'Group', why: 'Grouped by what, in which unit?' },
                { id: 'full', text: 'Screen time before sleep (minutes)', right: true, why: 'A name and a unit.' },
                { id: 'none', text: '(leave empty)', why: 'The marks 30 and 60 mean nothing without a unit.', blank: true },
              ],
            },
            {
              id: 'yname',
              label: 'Y axis label',
              options: [
                { id: 'none', text: '(leave empty)', why: 'The reader cannot tell if 7.4 is hours, a score or people.', blank: true },
                { id: 'short', text: 'Hours', why: 'Which hours? Sleeping or on the screen, over what time?' },
                { id: 'full', text: 'Mean sleep (hours a night)', right: true, why: 'Full name and unit.' },
              ],
            },
          ],
        },
        {
          type: 'write',
          id: 'caption',
          label: 'Write one sentence to put under the chart',
          hint: 'What should the viewer see? One or two sentences.',
          tips: ['Which group sleeps most and least, and by how many hours?', 'Will the viewer know the data are made up?', 'Does any word claim a cause?'],
          max: 300,
          rules: [
            { rule: 'cause', say: 'The word “{word}” claims a cause. The chart only shows that the groups differ.' },
            { rule: 'short', least: 10, say: 'Only {word} words. Say which groups differ and by how many hours.' },
          ],
          sample: {
            text: 'In this made-up data, the group with over 60 minutes of screen time before bed slept 5.9 hours on average, 1.5 hours less than the under 30 minutes group.',
            why: 'It has numbers and units, says the data are made up, and claims no cause.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'A chart for the poster',
    name: { text: 'Sleep chart' },
    rows: [
      { label: 'My caption', of: ['caption'] },
      { label: 'The chart I built from made-up data', of: ['chart'] },
      { label: 'The forms I chose for the six data sets', of: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'] },
    ],
  },
  close: 'Choose the chart by what the reader needs to see, and let the axis tell the truth.',
};
export default mission;
