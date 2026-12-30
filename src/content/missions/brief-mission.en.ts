import type { Mission, Rule } from '../../lib/missions/type.ts';

// Only the telling clauses of the three cards: naming the topic is not copying.
const cards = [
  'students who spend more time on', 'tend to report lower sleep quality', 'may be associated with changes in students’ sleeping habits and overall rest',
  'online interactions may interrupt students’ sleep routines', 'receiving messages or engaging in online conversations near bedtime', 'harder for students to maintain consistent sleeping habits',
  'varies depending on individual habits and other lifestyle factors', 'may not fully explain differences in students’ sleep quality',
].join(' | zz | ');

const copied: Rule = { rule: 'copied', from: cards, say: '“{word}” is word for word from a source card. Picture the card face down and say the idea your way.' };
const cause: Rule = { rule: 'cause', say: '“{word}” says one thing makes the other happen. No source shows a [[cause|causation]], only things that go together or may be related.' };
const wide: Rule = { rule: 'like', re: 'always|all students|every (student|one|teen)|everyone|prov(es|en|e that)', say: '“{word}” is stronger than what the three sources say. They use careful words: “tend to”, “may”, “depending on”.' };
const numbers: Rule = { rule: 'like', re: '\\d+([.,]\\d+)?\\s*(%|percent|hours?|minutes?|students)', say: 'Where does “{word}” come from? The three source cards have no numbers, so the brief cannot add one.' };

const none = 'Made-up source, written for practice';

const mission: Mission = {
  lesson: 'knowledge-brief',
  tone: 'coral',
  art: 'brief',
  minutes: '10-15',
  real: false,
  note: 'The topic and the three sources A, B and C here are made up for practice: they are not real studies and have no authors, years or numbers. Linh, Khôi and An are made up.',
  stages: [
    {
      id: 'read',
      name: 'Read sources',
      title: 'What did each source find?',
      say: { who: 'linh', text: 'Our teacher asked the team for a Knowledge Brief on social media and high school students’ sleep. I have three short sources, all made up for practice. Summarise the main finding of each source. If the source says something “may” happen, keep that uncertainty in your summary.' },
      blocks: [
        { type: 'read', id: 'card-a', title: 'Source A: Social media use and sleep quality', source: none, rows: [['Content', 'Students who spend more time on social media before bedtime tend to report lower sleep quality. This suggests that late-night social media use may be associated with changes in students’ sleeping habits and overall rest.']] },
        {
          type: 'ask',
          id: 'find-a',
          question: 'What is the main finding of Source A?',
          options: [
            { id: 'causes', text: 'Scrolling before bed makes students sleep worse.', why: 'Source A says “tend to” and “may be associated with”. The word “makes” turns two things that go together into a [[cause|causation]].' },
            { id: 'link', text: 'Students who spend longer on social media before bed tend to say they sleep less well.', right: true, why: 'It tells us when students used social media and how they rated their own sleep. “Tend to” describes a pattern. Source A leaves the cause open.', then: 'Just as strong as the source. On to Source B.' },
            { id: 'all', text: 'Every student who uses social media sleeps badly.', why: 'Source A compares heavier use with lighter use, and says “tend to”. It does not say this is true of everyone.' },
          ],
        },
        { type: 'read', id: 'card-b', title: 'Source B: Online interactions and sleep routines', source: none, rows: [['Content', 'Notifications and online interactions may interrupt students’ sleep routines. Receiving messages or engaging in online conversations near bedtime can make it harder for students to maintain consistent sleeping habits.']] },
        {
          type: 'ask',
          id: 'find-b',
          question: 'What is the main finding of Source B?',
          options: [
            { id: 'disrupt', text: 'Late messages and alerts may disrupt students’ bedtime routines.', right: true, why: 'Source B is about notifications, chats and regular hours, and says “may”. This keeps all of it.', then: 'That “may” matters. One source left.' },
            { id: 'time', text: 'The longer students use social media, the worse they sleep.', why: 'That is about time spent, close to Source A. Source B is about alerts and messages that arrive near bedtime.' },
            { id: 'off', text: 'Turning notifications off gets students to bed on time.', why: 'It sounds sensible, but Source B never says anyone tried turning them off. A brief records only what a source says.' },
          ],
        },
        { type: 'read', id: 'card-c', title: 'Source C: Individual differences in sleep quality', source: none, rows: [['Content', 'The relationship between social media use and sleep quality varies depending on individual habits and other lifestyle factors. This indicates that social media use alone may not fully explain differences in students’ sleep quality.']] },
        {
          type: 'ask',
          id: 'find-c',
          question: 'What is the main finding of Source C?',
          options: [
            { id: 'nothing', text: 'Social media has nothing to do with how students sleep.', why: 'Source C says social media “may not fully explain” it, not that it has nothing to do with it. Those are very different.' },
            { id: 'habits', text: 'Personal habits matter far more than social media does.', why: 'Source C does not compare which matters more. It only says other things play a part too.' },
            { id: 'varies', text: 'The link is not the same for everyone: it depends on habits and lifestyle.', right: true, why: 'That is the main idea: the link can be stronger or weaker, and social media is only part of the story.', then: 'Three findings in hand. Now let’s put them side by side.' },
          ],
        },
      ],
    },
    {
      id: 'connect',
      name: 'Connect',
      title: 'What do the sources say side by side?',
      say: { who: 'khoi', text: 'Telling A, then B, then C only gives three summaries. Synthesis means saying what they show together. Let’s split it: what is the same, what differs, and what no source says.' },
      blocks: [
        {
          type: 'sort',
          id: 'link',
          title: 'Put each statement in its group',
          kinds: [
            { id: 'same', name: 'Similarities', vi: '' },
            { id: 'diff', name: 'Differences', vi: '' },
            { id: 'extra', name: 'Additional factors', vi: '' },
            { id: 'nobody', name: 'No source says it', vi: '' },
          ],
          cards: [
            { id: 'topic', short: 'All about sleep', text: 'All three discuss being online and students’ sleep.', answer: ['same'], why: 'This is the thread that ties the three together, so the brief can start from it.' },
            { id: 'bed', short: 'Near bedtime', text: 'Sources A and B both look at the time close to sleep.', answer: ['same'], why: 'A says “before bedtime”, B says “near bedtime”. A shared point that neither source states by itself.' },
            { id: 'focus', short: 'Two things studied', text: 'A looks at time spent, while B looks at alerts and messages.', answer: ['diff'], why: 'Both focus on the evening, but they look at different things.' },
            { id: 'person', short: 'General or personal', text: 'A gives a common pattern, C says it differs from person to person.', answer: ['diff'], why: 'Different is not the same as opposite: a common pattern can still be stronger in some people than in others.' },
            { id: 'habit', short: 'Habits, lifestyle', text: 'Personal habits and lifestyle may also affect sleep.', answer: ['extra'], why: 'This is what Source C adds: there are other things besides social media.' },
            { id: 'fix', short: 'Banning phones', text: 'Banning phones in the evening will give students better sleep.', answer: ['nobody'], why: 'No source tried banning phones. This is a guess and cannot go into the brief as a finding.' },
          ],
        },
        {
          type: 'ask',
          id: 'overall',
          who: 'khoi',
          question: 'Which overall statement fits all three sources?',
          options: [
            { id: 'always', text: 'Using social media always makes students sleep badly.', why: '“Always” and “makes” both go too far. Source C says people differ, and no source shows a cause.' },
            { id: 'notify', text: 'Notifications are the only thing that affects students’ sleep.', why: 'Only Source B talks about notifications. Source C says outright that there are other factors.' },
            { id: 'may', text: 'Social media may be related to sleep, but it differs between people, with their habits and lifestyle.', right: true, why: 'This uses all three: A and B give the “may be related”, C gives the “differs between people”.', then: 'That is a synthesis sentence: it does not go source by source, yet it stands on all three.' },
          ],
        },
      ],
    },
    {
      id: 'outline',
      name: 'Outline',
      title: 'Which idea goes in which part?',
      say: { who: 'an', text: 'I drew up the five parts of the brief. Put each piece where it belongs, then build a paragraph a reader can follow.' },
      blocks: [
        {
          type: 'sort',
          id: 'parts',
          title: 'Put each piece in its part of the brief',
          kinds: [
            { id: 'topic', name: 'Topic & Background', vi: 'what and who' },
            { id: 'findings', name: 'Key Findings', vi: 'what was found' },
            { id: 'evidence', name: 'Supporting Evidence', vi: 'what holds it up' },
            { id: 'takeaways', name: 'Key Takeaways', vi: 'what to remember' },
            { id: 'refs', name: 'References', vi: 'sources used' },
          ],
          cards: [
            { id: 'about', short: 'The topic', text: 'Social media and sleep quality among high school students.', answer: ['topic'], why: 'It names the topic and the group studied, so it comes first.' },
            { id: 'fa', short: 'Source A’s point', text: 'Students who spend more time on social media before bed tend to rate their sleep quality lower.', answer: ['findings'], why: 'This is something a source found.' },
            { id: 'fc', short: 'Source C’s point', text: 'How strong the link is differs from one person to another.', answer: ['findings'], why: 'A difference is a finding too. Do not drop it to make things tidy.' },
            { id: 'detail', short: 'A supporting detail', text: 'Source B says messages near bedtime may make it harder for students to go to bed at a regular time.', answer: ['evidence'], why: 'A concrete detail with its source, there to hold up a finding.' },
            { id: 'take', short: 'What to remember', text: 'Pay attention to what students do before bed. Social media alone may not explain why some students sleep better than others.', answer: ['takeaways'], why: 'This is what the reader takes away after reading.' },
            { id: 'list', short: 'List of sources', text: 'Source A, Source B, Source C.', answer: ['refs'], why: 'The list of sources comes last so the reader can find them again.' },
          ],
        },
        {
          type: 'order',
          id: 'flow',
          title: 'Put four sentences into one paragraph that flows',
          items: [
            { id: 'but', text: 'However, one source points out that this is not the same for every student.' },
            { id: 'open', text: 'So it is still unclear how big a part social media plays next to other habits.' },
            { id: 'start', text: 'Three sources discuss being online and students’ sleep.' },
            { id: 'two', text: 'Two of them focus on the time right before bed: prolonged scrolling and late messages.' },
          ],
          answer: ['start', 'two', 'but', 'open'],
          why: 'It goes from the shared subject, to what is alike, then what differs, and ends with what is not known. “Two of them”, “However” and “So” show which sentence follows which.',
        },
      ],
    },
    {
      id: 'findings',
      name: 'Findings',
      title: 'Write the opening and the key findings',
      say: { who: 'linh', text: 'Your words now. In Key Findings, try putting the idea at the start of each sentence and the source in brackets at the end.' },
      blocks: [
        {
          type: 'write',
          id: 'background',
          label: 'Topic & Background',
          hint: 'Two sentences: what the brief is about, which group it looks at, and why it matters. No results yet.',
          tips: ['What must someone who read none of the sources know first?', 'Which students are you talking about?'],
          max: 400,
          rules: [cause, wide, numbers, copied, { rule: 'short', least: 12, say: 'Only {word} words so far. A reader needs the topic, who it is about, and what the brief gathers.' }],
          sample: { text: 'For many high school students, social media is part of the evening. This brief puts three sources side by side to see how that habit relates to sleep.', why: 'The first sentence gives the background, the second says what the brief will do. No result is told too early.' },
        },
        {
          type: 'write',
          id: 'joint',
          label: 'Key Findings',
          hint: 'Three or four sentences: what the three sources show together, and where they differ. Put (Source A), (Source B) or (Source C) after the matching idea.',
          tips: ['Does your first sentence start with a shared idea, or with one source?', 'Which two sources meet at the same point?', 'Which source makes the story less simple?'],
          rows: 5,
          max: 900,
          rules: [
            { rule: 'like', re: '(^|[.!?\\n])\\s*(according to\\s+)?source\\s+[abc](?!\\p{L}|\\s*(and|,)\\s*[abc](?!\\p{L}))[^.!?\\n]*[.!?\\n]+\\s*(according to\\s+)?source\\s+[abc](?!\\p{L}|\\s*(and|,)\\s*[abc](?!\\p{L}))', say: 'Two sentences in a row open with a source, so the paragraph is going source by source. Open with the shared idea and move the source into brackets at the end.' },
            { rule: 'unlike', re: 'both|all three|two sources|three sources|share|agree', say: 'Nothing gathers the sources yet, such as “all three” or “two sources both”. Where are they alike?' },
            { rule: 'unlike', re: 'however|but|while|whereas|differ|not the same|although', say: 'This paragraph has no difference in it yet. What does Source C add to the other two?' },
            { rule: 'unlike', re: 'source\\s+[abc]', say: 'No source is named. A reader needs to know where each idea comes from.' },
            cause, wide, numbers, copied,
          ],
          good: 'Ideas first, sources after, with both what is alike and what differs. Read it aloud once: does each sentence lead to the next?',
          sample: { text: 'All three sources discuss online activity and students’ sleep. Two of them focus on the time just before bed. Students who spend longer on social media then tend to say they sleep less well (Source A), while messages near bedtime may disrupt their sleep routine (Source B). However, the link between social media use and sleep can vary with each student’s habits and lifestyle (Source C).', why: 'Each sentence starts with an idea. “Two of them” introduces a shared focus, “while” compares the findings and “However” introduces a difference.' },
        },
      ],
    },
    {
      id: 'support',
      name: 'Evidence',
      title: 'Which source holds up which idea?',
      say: { who: 'an', text: 'Every claim in your brief needs evidence. Before you write, check which sources support each claim and flag any claims you cannot back up.' },
      blocks: [
        {
          type: 'sort',
          id: 'claims',
          title: 'Match each idea with the source that supports it',
          kinds: [
            { id: 'a', name: 'Source A', vi: '' },
            { id: 'b', name: 'Source B', vi: '' },
            { id: 'c', name: 'Source C', vi: '' },
            { id: 'ab', name: 'A and B together', vi: '' },
            { id: 'nobody', name: 'No source', vi: '' },
          ],
          cards: [
            { id: 'time', short: 'Heavier use', text: 'Students who use it more before bed tend to rate their sleep lower.', answer: ['a'], why: 'Only Source A talks about using it more or less.' },
            { id: 'ping', short: 'Upset routine', text: 'Late messages may leave bedtime less regular.', answer: ['b'], why: 'This is the finding of Source B.' },
            { id: 'differ', short: 'People differ', text: 'The link between social media use and sleep can vary from student to student.', answer: ['c'], why: 'Source C says the link differs from person to person.' },
            { id: 'night', short: 'Close to sleep', text: 'What happens close to bedtime is worth paying attention to when we talk about sleep.', answer: ['ab'], why: 'This idea is wider than either source and stands on both. That is where synthesis makes something new.' },
            { id: 'hours', short: 'Two-hour line', text: 'More than two hours every evening is sure to ruin sleep.', answer: ['nobody'], why: 'No card has a number or the word “sure”. Leave out any idea that no source supports.' },
          ],
        },
        {
          type: 'write',
          id: 'proof',
          label: 'Supporting Evidence',
          hint: 'Pick one of your main ideas, then give two details that hold it up, each with its source.',
          tips: ['Which idea do you want to hold up?', 'Which detail is more concrete than the idea itself?', 'In which source can a reader find it again?'],
          rows: 4,
          max: 700,
          insert: [{ name: 'Add the shared idea', of: 'claims/ab' }],
          rules: [{ rule: 'unlike', re: 'source\\s+[abc]', say: 'You have not said which source this detail is from. Without a source a reader cannot check it.' }, cause, wide, numbers, copied, { rule: 'short', least: 15, say: 'Only {word} words so far. Name the idea being supported, then the detail from the source.' }],
          sample: { text: 'Two sources suggest paying attention to what happens just before bed. Students who spend longer on social media before bed tend to say they sleep less well (Source A). Alerts and messages near bedtime may make it harder to keep a regular bedtime (Source B).', why: 'The reader sees which idea is being held up, and two different details that hold it.' },
        },
      ],
    },
    {
      id: 'finish',
      name: 'Finish',
      title: 'What should the reader remember?',
      say: { who: 'linh', text: 'Only the source list and the takeaways left. A good brief also says what we do not know, so nobody believes it more than they should.' },
      blocks: [
        {
          type: 'ask',
          id: 'refs',
          question: 'Which References list records just what we have?',
          text: '“n.d.” means the source gives no date. The three names below are made-up documents, not real studies.',
          options: [
            { id: 'invented', text: 'Nguyen, A. (2024). Social media and sleep. Tran, B. (2023). Night alerts. Le, C. (2022). Individual differences.', why: 'The source cards have no authors or years. Adding them is inventing citations, the worst mistake a brief can make.' },
            { id: 'honest', text: 'Source A. (n.d.). Social media use and sleep quality. Source B. (n.d.). Online interactions and sleep routines. Source C. (n.d.). Individual differences in sleep quality.', right: true, why: 'All three sources used, only what we know, and it says openly that there is no year.', then: 'Nothing added that is not there. Now the last part.' },
            { id: 'two', text: 'Source A. (n.d.). Social media use and sleep quality. Source B. (n.d.). Online interactions and sleep routines.', why: 'The brief uses Source C for the difference, so C has to be on the list too.' },
          ],
        },
        {
          type: 'write',
          id: 'takeaway',
          label: 'Key Takeaways',
          hint: 'Two or three sentences: what to remember, and what the three sources still do not tell us. Do not copy your Key Findings again.',
          tips: ['If the reader remembers one sentence, which one?', 'Do we know how many students were asked?', 'Do we know which thing happened first?'],
          rows: 4,
          max: 600,
          insert: [{ name: 'Add my Key Findings', of: 'joint' }],
          rules: [
            { rule: 'unlike', re: 'not (yet )?(known|clear|tell|say|show)|unknown|unclear|uncertain|do(es)? not (yet )?(know|say|show|tell)|cannot tell|still need|open question', say: 'Nothing here says what is still unknown. Which question do the three sources leave open?' },
            cause, wide, numbers, copied,
            { rule: 'short', least: 15, say: 'Only {word} words so far. Write what to remember and what is still unknown.' },
          ],
          good: 'There is a takeaway and there is an open question. Check again: does every sentence stand on at least one source?',
          sample: { text: 'When thinking about students’ sleep, it’s worth considering how much time they spend online late at night. That alone can’t explain the differences between students. The three sources do not show which thing is the cause, and they do not say which students were surveyed.', why: 'The first sentence is what to take away, the second shows the gap for someone to look into next.' },
          self: ['The findings match what the sources say.', 'Information from several sources is connected.', 'Every main idea has evidence under it.', 'The five parts follow a clear order.', 'All three sources are in the References.'],
        },
      ],
    },
  ],
  piece: {
    title: 'My Knowledge Brief',
    name: { text: 'Social media and sleep' },
    rows: [
      { label: 'Topic & Background', of: ['background'] },
      { label: 'Key Findings', of: ['joint'] },
      { label: 'Supporting Evidence', of: ['proof'] },
      { label: 'Key Takeaways', of: ['takeaway'] },
      { label: 'References', of: ['refs'] },
      { label: 'What each source found', of: ['find-a', 'find-b', 'find-c'] },
      { label: 'Similarities', of: ['link/same'] },
      { label: 'Differences', of: ['link/diff'] },
      { label: 'Additional factors', of: ['link/extra'] },
    ],
  },
  close: 'Synthesis is not telling one source after another. Say what they show together, where they differ, and what is still unknown.',
};
export default mission;
