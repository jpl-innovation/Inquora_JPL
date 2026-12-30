import type { Mission } from '../../lib/missions/type.ts';

// Retold from each abstract (europepmc) or, for Scott and Woods, from what the 2021 paper says about it.
const cain: [string, string][] = [
  ['Published in', 'Sleep Medicine 11, 735-742 (2010). DOI 10.1016/j.sleep.2010.02.006'],
  ['Asks', 'What have studies of electronic devices and the sleep of children and teenagers found?'],
  ['How', 'A [[review|review]]: it gathers 36 existing papers on TV, computers, games, the Internet, phones and music.'],
  ['Found', 'The two things tied most consistently to using devices were going to bed later and sleeping fewer hours in total. It also proposes a model to explain it.'],
];
const woods: [string, string][] = [
  ['Published in', 'Journal of Adolescence 51, 41-49 (2016). DOI 10.1016/j.adolescence.2016.05.008'],
  ['Asks', 'How is social media use related to sleep, self-esteem, anxiety and depression?'],
  ['How', '467 teenagers in Scotland. It measured overall use, night-time use and how emotionally attached they were to social media.'],
  ['Found', 'Those who used it more slept worse, had lower self-esteem and more anxiety and depression. Night-time use still predicted worse sleep after anxiety, depression and self-esteem were taken into account.'],
];
const schuur: [string, string][] = [
  ['Published in', 'Health Communication 34, 552-559 (online 2018). DOI 10.1080/10410236.2017.1422101'],
  ['Asks', 'How are social media use and stress from social media related to trouble falling asleep and daytime sleepiness, at one moment and over time?'],
  ['How', '1,441 teenagers aged 11 to 15, surveyed in three rounds three to four months apart.'],
  ['Found', 'In each survey, both heavier use and greater stress were linked to trouble falling asleep and daytime sleepiness. Once the researchers accounted for stress, knowing how much students used social media added no predictive value. Only stress predicted both problems at later surveys, and only among girls.'],
];
const pieters: [string, string][] = [
  ['Published in', 'Behavioral Sleep Medicine 12, 427-443 (2014). DOI 10.1080/15402002.2012.694381'],
  ['Asks', 'How is media use in the hour before bed related to sleep, and does parental control change that?'],
  ['How', 'Asked once, 1,926 students in Belgium, average age 16.9.'],
  ['Found', 'Except for TV, media use went with later bedtimes and longer time to fall asleep. On school days, parental control changed the link between bedtime and computer or music player use.'],
];
const scott: [string, string][] = [
  ['Published in', 'Current Sleep Medicine Reports 5, 141-149 (2019). DOI 10.1007/s40675-019-00148-9'],
  ['Title', 'Understanding links between social media use, sleep and mental health: recent progress and current challenges'],
  ['How far we read', 'Our team has not read the abstract of this one. The lines below are what the 2021 Dutch paper says when citing it.'],
  ['First point cited', 'Frequency of use and problematic use should be treated as different things (cited with two other works).'],
  ['Second point cited', 'It has been argued that when social media is used may matter more than how long.'],
];
const retold = [cain, woods, schuur, pieters, scott].flatMap((rows) => rows.map(([, value]) => value)).join(' ');

const mission: Mission = {
  lesson: 'research-report',
  tone: 'coral',
  art: 'table',
  minutes: '10-15',
  real: true,
  note: 'The five studies are real. INQUORA retells them from their abstracts, except Scott and Woods, which we only know through the 2021 Dutch paper. Linh, Khôi and An are made up.',
  stages: [
    {
      id: 'shelf',
      name: 'Library',
      title: 'The first two studies',
      say: { who: 'linh', text: 'Before you ask a new question, find out what earlier studies discovered. A literature review compares studies to see where their findings agree or differ. Read the first two and look at the methods each team used.' },
      blocks: [
        { type: 'read', id: 'cain', title: 'Cain and Gradisar (2010): Electronic media use and sleep in school-aged children and adolescents', rows: cain, source: 'Retold from the abstract' },
        { type: 'read', id: 'woods', title: 'Woods and Scott (2016): #Sleepyteens', rows: woods, source: 'Retold from the abstract. The 2021 Dutch paper says students were surveyed only once.' },
        {
          type: 'ask',
          id: 'kind',
          question: 'How did Cain and Gradisar’s study differ from Woods and Scott’s?',
          options: [
            { id: 'review', text: 'Cain and Gradisar reviewed existing papers, while Woods and Scott surveyed students directly.', right: true, why: 'A [[review|review]] brings together findings from several studies. A survey collects answers from its participants.' },
            { id: 'social', text: 'Cain and Gradisar look only at social media, Woods and Scott look at all devices.', why: 'The other way round. Cain and Gradisar cover many devices, Woods and Scott look at social media.' },
            { id: 'exp', text: 'Cain and Gradisar ran an experiment, Woods and Scott only reread old books.', why: 'Neither of the two is an experiment from what is described above.' },
          ],
        },
        {
          type: 'ask',
          id: 'woods-design',
          who: 'khoi',
          question: 'What was the research design used by Woods and Scott (2016)?',
          options: [
            { id: 'exp', text: 'Experiment: split into groups and have one stop using social media.', why: 'Nobody’s habits were changed. They only measured things as they were.' },
            { id: 'cross', text: 'Cross-sectional: everything was asked at one point in time.', right: true, why: 'A [[cross-sectional|cross-sectional]] study sees things go together but cannot tell which came first.' },
            { id: 'long', text: 'Over time: the same students were asked again later.', why: 'There is only one measurement. A [[longitudinal|longitudinal]] study asks at least twice.' },
          ],
        },
      ],
    },
    {
      id: 'more',
      name: 'Read more',
      title: 'Three more studies',
      say: { who: 'an', text: 'Three more studies. Which one follows people over time? Which one looks at parents? Which one have we not read the abstract of yet? A source we have not read is a source we cannot cite yet.' },
      blocks: [
        { type: 'read', id: 'schuur', title: 'Van der Schuur, Baumgartner and Sumter (2019): Social Media Use, Social Media Stress, and Sleep', rows: schuur, source: 'Retold from the abstract' },
        { type: 'read', id: 'pieters', title: 'Pieters and colleagues (2014): Effects of pre-sleep media use on sleep/wake patterns and daytime functioning', rows: pieters, source: 'Retold from the abstract' },
        { type: 'read', id: 'scott', title: 'Scott and Woods (2019)', rows: scott, source: 'From sections 1 and 1.3 of van den Eijnden and colleagues (2021)' },
        {
          type: 'ask',
          id: 'long',
          who: 'an',
          question: 'What did van der Schuur and colleagues find when following students over time?',
          options: [
            { id: 'use', text: 'Heavy social media use predicted every kind of sleep problem in all students.', why: 'The abstract does not say that. Over time, only stress from social media predicted sleep problems, and only among girls.' },
            { id: 'none', text: 'Nothing at all predicted anything for anyone, whatever was measured.', why: 'One thing did predict: stress from social media, among girls.' },
            { id: 'stress', text: 'Stress from social media predicted later trouble falling asleep and sleepiness, only in girls.', right: true, why: 'That is why the authors advise looking at how teenagers feel and cope, not just counting how often they use it.' },
          ],
        },
      ],
    },
    {
      id: 'matrix',
      name: 'Literature Matrix',
      title: 'Compare the studies in one table',
      say: { who: 'khoi', text: 'Now let’s build the literature matrix. First, we’ll group the studies by how they were done. That tells us what conclusions we can draw from each one.' },
      blocks: [
        {
          type: 'sort',
          id: 'designs',
          title: 'How was each study done?',
          kinds: [
            { id: 'review', name: 'Review', vi: 'Gathers papers' },
            { id: 'cross', name: 'One moment', vi: 'Cross-sectional' },
            { id: 'time', name: 'Over time', vi: 'Longitudinal' },
          ],
          cards: [
            { id: 'c', short: 'Cain and Gradisar', text: 'Cain and Gradisar (2010)', answer: ['review'], why: 'They gathered 36 published papers.' },
            { id: 'w', short: 'Woods and Scott', text: 'Woods and Scott (2016)', answer: ['cross'], why: 'Asked once. You cannot tell what came first.' },
            { id: 'p', short: 'Pieters', text: 'Pieters and colleagues (2014)', answer: ['cross'], why: 'The abstract says it is cross-sectional.' },
            { id: 's', short: 'Van der Schuur', text: 'Van der Schuur and colleagues (2019)', answer: ['time'], why: 'There were three survey rounds, so it could look over time (as well as at one moment).' },
            { id: 'e', short: 'Dutch study 2021', text: 'Van den Eijnden and colleagues (2021), the Dutch study', answer: ['time'], why: 'Asked twice, one year apart.' },
          ],
        },
        {
          type: 'read',
          id: 'table',
          title: 'Our Literature Matrix',
          source: 'The column “Does not tell” is our team’s reading of the design and scope, not the authors’ words.',
          table: {
            caption: 'The four studies whose abstracts we read',
            head: ['Study', 'Purpose', 'Method', 'Main finding', 'Does not tell'],
            rows: [
              ['Cain and Gradisar 2010', 'Gather what is known on devices and sleep', 'Review of 36 papers', 'Later bedtime, less sleep', 'Social media alone; what comes first'],
              ['Woods and Scott 2016', 'Social media, sleep and mood', 'Cross-sectional, 467', 'More use, especially at night, was linked to poorer sleep', 'What comes first; bedtime'],
              ['Van der Schuur et al. 2018', 'Use, stress and sleep', '3 rounds, 1,441', 'Stress predicted trouble falling asleep and daytime sleepiness in girls', 'Bedtime, sleep quality'],
              ['Pieters et al. 2014', 'Media before bed and parents', 'Cross-sectional, 1,926', 'Linked with a later bedtime; the link differs with how much parents control media use', 'What comes first; social media alone'],
            ],
          },
        },
        {
          type: 'write',
          id: 'cell',
          label: 'Fill in your own cell: pick one study, write what it found and what it does not show',
          hint: 'In your own words, no copying.',
          tips: ['What was the main purpose?', 'Was it asked once or several times?', 'What is the most important finding, and what can it not answer?'],
          max: 500,
          rules: [
            { rule: 'copied', from: retold, say: 'The phrase “{word}” matches our summary above. Look away and write the idea in your own words.' },
            { rule: 'cause', say: 'You used “{word}”. Most studies here only saw two things go together.' },
            { rule: 'short', least: 15, say: 'Only {word} words. This cell needs both what was found and what is still unknown.' },
          ],
          good: 'Your cell is in your own words and does not go too far.',
          sample: { text: 'Pieters and colleagues surveyed Belgian pupils once. Pupils who often used a computer or phone in the evening tended to go to bed later. The survey could not show which came first.', why: 'Short, both ideas, and no borrowed sentences.' },
        },
      ],
    },
    {
      id: 'themes',
      name: 'Themes',
      title: 'Group by theme',
      say: { who: 'linh', text: 'A good review does not go study by study, it goes theme by theme. Where do they agree, and where do they differ?' },
      blocks: [
        {
          type: 'sort',
          id: 'topics',
          title: 'Which theme does each finding belong to?',
          kinds: [
            { id: 'bed', name: 'Bedtime', vi: '' },
            { id: 'sleep', name: 'Sleep quality', vi: '' },
            { id: 'parents', name: 'The role of parents', vi: '' },
          ],
          cards: [
            { id: 'cain', short: 'Cain: late bedtime', text: 'Cain and Gradisar: device use is most consistently tied to late bedtime and less sleep.', answer: ['bed'], why: 'This is about timing, not how the sleep feels.' },
            { id: 'woods', short: 'Woods: poor sleep', text: 'Woods and Scott: night-time social media use predicts poorer sleep quality.', answer: ['sleep'], why: 'It is about the sleep quality students feel.' },
            { id: 'pieters', short: 'Pieters: control', text: 'Pieters and colleagues: parental control changes the link between computers and bedtime.', answer: ['parents', 'bed'], why: 'This one speaks of both parents and bedtime, so either place makes sense.' },
            { id: 'schuur', short: 'Schuur: sleepy', text: 'Van der Schuur and colleagues: social media stress predicts daytime sleepiness in girls.', answer: ['sleep'], why: 'Daytime sleepiness is about feeling short of sleep, not the hour of going to bed.' },
          ],
        },
        {
          type: 'ask',
          id: 'agree',
          many: true,
          question: 'Side by side, which statements are true?',
          options: [
            { id: 'link', text: 'Several studies find that device or social media use goes with later or worse sleep.', right: true, why: 'That is the common ground: Cain and Gradisar, Woods and Scott, and Pieters all see a link at one moment.' },
            { id: 'follow', text: 'When researchers followed the same students over time, the links were weaker and varied with what they measured.', right: true, why: 'Van der Schuur found mainly stress, and only in girls, not general use.' },
            { id: 'same', text: 'All studies measured the same thing, so their results can simply be added up.', why: 'No. Some measured TV and computers, some social media, some daytime sleepiness. Watch what was measured.' },
            { id: 'proof', text: 'Because several studies agree, social media must be the cause of poor sleep.', why: 'Many one-time surveys agreeing still does not tell which came first.' },
          ],
        },
      ],
    },
    {
      id: 'gap',
      name: 'The gap',
      title: 'What is missing, and who fills it?',
      say: { who: 'khoi', text: 'Now we can find the gap. Let’s see what the 2021 Dutch study (van den Eijnden and colleagues) did after these.' },
      blocks: [
        {
          type: 'read',
          id: 'dutch',
          title: 'What did the 2021 Dutch study do?',
          rows: [
            ['Participants', '2,021 teenagers aged 11 to 17 in the Netherlands'],
            ['How', 'Asked twice, one year apart'],
            ['Measured', 'Frequency of use, problematic use, bedtime, sleep quality, parents’ rules'],
            ['Found', 'Frequency of use [[predicted|predict]] a later bedtime (β = 0.14) but did not predict sleep quality'],
          ],
          source: 'Van den Eijnden and colleagues (2021), sections 2 and 3.3',
        },
        {
          type: 'ask',
          id: 'studied',
          question: 'Before the Dutch study, what had been looked at a lot?',
          options: [
            { id: 'bed-time', text: 'The bedtime of the same students followed over several years.', why: 'That is what was missing, not what had been studied a lot.' },
            { id: 'once', text: 'The link between social media or device use and sleep at one point in time.', right: true, why: 'Most of the studies above asked once and saw a link.' },
            { id: 'exp', text: 'Experiments banning phones and then measuring sleep in a laboratory.', why: 'None of the studies we read was an experiment.' },
          ],
        },
        {
          type: 'ask',
          id: 'missing',
          who: 'an',
          question: 'Which sentence states the gap correctly?',
          options: [
            { id: 'nothing', text: 'Nobody has ever studied social media and sleep before now.', why: 'Too broad and false. You just read four studies about it.' },
            { id: 'country', text: 'No study had asked students anywhere outside the Netherlands.', why: 'The studies above asked in Scotland and Belgium.' },
            { id: 'gap', text: 'There is little evidence over time on bedtime, sleep quality and the role of parents’ rules.', right: true, why: 'This is a narrow [[gap|gap]]: you know what is missing and where.' },
          ],
        },
        {
          type: 'ask',
          id: 'how',
          question: 'How does the Dutch study fill that gap?',
          options: [
            { id: 'follow', text: 'It asks twice, measures bedtime and sleep quality, and looks at parents’ rules.', right: true, why: 'It goes straight at the three missing things. It still does not show that one thing causes the other.' },
            { id: 'more', text: 'It only asks many more people, with everything else as before.', why: 'More people alone do not fill a gap about time.' },
            { id: 'lab', text: 'It measures sleep by machine in a laboratory, with no self-reports.', why: 'The Dutch study used questionnaires, [[answered by the students themselves|self-report]].' },
          ],
        },
      ],
    },
    {
      id: 'write',
      name: 'Write',
      title: 'Write the research gap statement',
      say: { who: 'linh', text: 'Last step: say what people knew, what is missing, and how the new study handles it. Write by idea, not “this one says, that one says”.' },
      blocks: [
        {
          type: 'write',
          id: 'statement',
          label: 'Your research gap statement',
          hint: 'Three to five sentences: what was known, what is missing, what the new study does.',
          tips: ['What do several studies agree on?', 'What is still unclear, and where exactly?', 'How does the Dutch study handle that gap?'],
          rows: 6,
          max: 1000,
          insert: [{ name: 'Insert my table entry', of: 'cell' }],
          rules: [
            { rule: 'like', re: '(?:^|[.!?\\n])\\s*(?:according to )?(?:cain|woods|scott|pieters|van der schuur)(?:et al\\.|[^.!?\\n])*[.!?\\n]+\\s*(?:according to )?(?:cain|woods|scott|pieters|van der schuur)', say: 'Sentences in a row begin with an author, so it reads like a list of summaries. Try opening with a shared idea.' },
            { rule: 'copied', from: retold, say: 'The phrase “{word}” matches our summary. Try putting it in your own words.' },
            { rule: 'cause', say: 'You used “{word}”. These studies found links, not causes.' },
            { rule: 'like', re: '(nobody|no one|no study|no research) (has )?(ever )?(studied|looked|researched)( at)? social media', say: '“{word}” is too broad and not true. Name the aspect that is missing.' },
            { rule: 'unlike', re: 'earlier|previous|past|studies|research has', say: 'What earlier work found is not there. Start with “Earlier studies…”.' },
            { rule: 'unlike', re: 'little|few|lack|missing|limited|not yet|only|unclear', say: 'No gap visible. What is missing or rare?' },
            { rule: 'unlike', re: 'over time|longitudinal|follow|twice|a year', say: 'How the new study handles the gap is not there. What does it do differently?' },
            { rule: 'short', least: 30, say: 'Only {word} words. This needs all three ideas.' },
          ],
          good: 'It has all three ideas and follows themes. Read it aloud once to see that it flows.',
          sample: {
            text: 'Earlier studies often found that young people who are online a lot tend to stay up late or sleep badly. Most of them, however, surveyed students only once, so little is known about how this unfolds over time, especially for bedtime and family rules. The 2021 Dutch team added to this by returning to the same pupils after a year and including parental rules.',
            why: 'The first sentence is common ground, the second is the gap, the last is how it is handled.',
          },
        },
        {
          type: 'read',
          id: 'summary',
          title: 'Short Literature Matrix',
          text: [
            'Cain and Gradisar 2010, review of 36 papers: devices are tied to later bedtime and less sleep.',
            'Woods and Scott 2016, cross-sectional, 467: more frequent social media use, especially at night, was linked to poorer sleep.',
            'Van der Schuur and colleagues 2019, three rounds, 1,441: stress from social media predicted trouble falling asleep and daytime sleepiness at later surveys only among girls.',
            'Pieters and colleagues 2014, cross-sectional, 1,926: parental control changes the link.',
            'Scott and Woods 2019: abstract not read, read it before citing it.',
            'Van den Eijnden and colleagues 2021, two rounds, 2,021: frequency of use predicted later bedtime, not sleep quality.',
          ],
        },
      ],
    },
  ],
  piece: {
    title: 'Literature Matrix and research gap',
    name: { text: 'Sleep literature' },
    rows: [
      { label: 'My gap statement', of: ['statement'] },
      { label: 'The cell I wrote in the Literature Matrix', of: ['cell'] },
      { label: 'The gap', of: ['missing'] },
      { label: 'Short Literature Matrix', of: ['summary'] },
    ],
  },
  close: 'Do not retell studies one by one. Put them side by side, find what they share and where they differ, then what is missing.',
};
export default mission;
