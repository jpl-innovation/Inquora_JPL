import type { Mission } from '../../lib/missions/type.ts';

// Both sources are made up, so their wording is written once here and used wherever it must match letter for letter.
const quoteA = 'Students who reported using social media within 30 minutes before bedtime also tended to report lower sleep quality';
const findingB = '62% of respondents reported using social media within 30 minutes before sleeping at least four nights per week.';
const refA = 'Nguyen, M. T., & Tran, H. P. (2023). Social media use before bedtime and sleep quality among high school students. Journal of Youth and Learning, 8(2), 34–46.';
const refB = 'Le, A. Q., & Pham, N. D. (2024). Digital routines among urban adolescents: Findings from a school-based survey. Vietnamese Journal of Adolescent Studies, 5(1), 12–25.';
const madeUp = 'A made-up source, written for practice';

const mission: Mission = {
  lesson: 'citation-clinic',
  tone: 'ink',
  art: 'citation',
  minutes: '10-15',
  real: false,
  note: 'Every source in this mission is made up: the authors, titles, journals, page numbers, quoted sentences and figures were written for practice. Do not cite them in real work. Linh, Khôi and An are made up too.',
  stages: [
    {
      id: 'find',
      name: 'Find it',
      title: 'Does this idea need a source?',
      say: { who: 'linh', text: 'Hi. Our team has two research articles about using social media before bed. Can you help us decide which sentences need a citation and which article to cite?' },
      blocks: [
        {
          type: 'read',
          id: 'source-a',
          title: 'Source A',
          source: madeUp,
          rows: [
            ['Authors', 'Nguyen, M. T. and Tran, H. P.'],
            ['Year', '2023'],
            ['Article title', 'Social media use before bedtime and sleep quality among high school students'],
            ['Journal', 'Journal of Youth and Learning, volume 8, issue 2, pages 34–46'],
            ['Passage on page 38', `“${quoteA}.”`],
          ],
        },
        {
          type: 'read',
          id: 'source-b',
          title: 'Source B',
          source: madeUp,
          rows: [
            ['Authors', 'Le, A. Q. and Pham, N. D.'],
            ['Year', '2024'],
            ['Article title', 'Digital routines among urban adolescents: Findings from a school-based survey'],
            ['Journal', 'Vietnamese Journal of Adolescent Studies, volume 5, issue 1, pages 12–25'],
            ['Passage on page 17', `“${findingB}”`],
          ],
        },
        {
          type: 'sort',
          id: 'needs',
          title: 'Put the four sentences where they belong',
          text: 'Which ones need no source? Which ones do, and where did they come from?',
          kinds: [
            { id: 'none', name: 'No source', vi: 'our own words' },
            { id: 'a', name: 'Source A', vi: 'Nguyen and Tran' },
            { id: 'b', name: 'Source B', vi: 'Le and Pham' },
          ],
          cards: [
            { id: 'aim', short: 'Opening sentence', text: 'This paper explores the relationship between social media use and students’ sleep quality.', answer: ['none'], why: 'It says what our own paper will do. It borrows nobody’s result or idea.' },
            { id: 'linked', short: 'The association', text: 'Researchers found that students who used social media in the half hour before bed tended to report poorer sleep.', answer: ['a'], why: 'This is the finding of Source A, even though the words are different.' },
            { id: 'share', short: 'The 62% figure', text: 'A study found that 62% of surveyed students used social media before sleeping at least four nights per week.', answer: ['b'], why: 'The figure is someone else’s work. It comes from the passage in Source B.' },
            { id: 'worth', short: 'Why this topic', text: 'This topic is worth investigating because digital habits are part of everyday life.', answer: ['none'], why: 'This is the team’s own reason, and something most people know.' },
          ],
        },
      ],
    },
    {
      id: 'use',
      name: 'Use it',
      title: 'Quote or paraphrase?',
      say: { who: 'khoi', text: 'You can quote the author’s exact words or paraphrase the idea in your own words. Cite the source either way. Let’s try both.' },
      blocks: [
        {
          type: 'ask',
          id: 'when',
          question: 'When is it better to quote than to paraphrase?',
          options: [
            { id: 'hard', text: 'When the sentence is so hard that I cannot say it another way yet.', why: 'If you do not understand it yet, read again or ask someone. Copying a sentence you do not understand makes it easy to misuse.' },
            { id: 'wording', text: 'When the author’s exact wording matters, as in a definition.', right: true, why: 'Quote when changing the words would lose the exact meaning. Otherwise paraphrase: it shows the reader you understood.' },
            { id: 'numbers', text: 'When the sentence has a number, because new words would change it.', why: 'You can paraphrase and keep the number as it is. The number does not need the whole original sentence with it.' },
          ],
        },
        {
          type: 'write',
          id: 'quote',
          label: 'Quote this sentence from Source A, with quotation marks and a citation',
          hint: `Original, page 38 (made-up source): ${quoteA}.`,
          tips: ['Is every word inside the quotation marks the same as the original?', 'Do the brackets have the authors, the year and the page?', 'Where does the full stop go?'],
          max: 400,
          rules: [
            { rule: 'unlike', re: '[“"][^”"]+[”"]', say: 'There are no quotation marks yet. Without them the reader thinks these are your words.' },
            { rule: 'unlike', re: quoteA, say: 'The copied sentence is not the same as the original, word for word. Compare them again.' },
            { rule: 'unlike', re: 'Nguyen\\s*&\\s*Tran,\\s*2023|Nguyen and Tran\\s*\\(2023', say: 'The authors and year are not right yet. In brackets, write (Nguyen & Tran, 2023, ...).' },
            { rule: 'unlike', re: 'p\\.\\s*38', say: 'A direct quotation needs the page number, written p. 38.' },
            { rule: 'like', re: '\\.\\s*[”"]\\s*\\(', say: 'Take out the full stop before the closing quotation mark. It goes after the citation.' },
          ],
          good: 'Quotation marks, authors, year and page are all there.',
          sample: { text: `“${quoteA}” (Nguyen & Tran, 2023, p. 38).`, why: 'The authors’ words sit inside quotation marks, the citation follows, and the full stop comes last.' },
        },
        { type: 'read', id: 'patch-read', board: true, title: 'An’s draft (Source B, made up)', text: ['62% of participants said they used social media within 30 minutes before going to sleep a minimum of four nights each week (Le & Pham, 2024).'] },
        {
          type: 'ask',
          id: 'patch',
          who: 'an',
          question: 'Is An’s sentence a paraphrase yet?',
          options: [
            { id: 'cited', text: 'Yes, because An gave the authors and year at the end.', why: 'The citation says whose idea it is, but not that most of the wording is theirs too.' },
            { id: 'words', text: 'Yes, because An swapped several words for similar ones.', why: 'Swapping in similar words while keeping the same frame leaves it the author’s sentence.' },
            { id: 'patchwork', text: 'No, An only changed a few words in the author’s sentence.', right: true, why: 'Changing a few words is still copying. It is called patchwriting. To paraphrase: read until you understand, cover the source, then tell it your way.', then: 'I see. Can you rewrite this one for me?' },
          ],
        },
        {
          type: 'write',
          id: 'say',
          label: 'Paraphrase the finding from Source B in your own words, with a citation',
          hint: `Original, page 17 (made-up source): ${findingB}`,
          tips: ['With the original covered, how would you tell this to a friend?', 'Are the figure, the time window and the number of nights still right?', 'Does the reader know whose finding this is?'],
          max: 400,
          rules: [
            { rule: 'copied', from: findingB, say: 'You kept “{word}”. Changing a few words but keeping the original sentence structure still counts as copying. Try starting the sentence another way.' },
            { rule: 'unlike', re: '62\\s*(%|percent)|six (in|out of) ten', say: 'Your sentence has lost the figure of 62%. A paraphrase keeps the meaning.' },
            { rule: 'unlike', re: 'four|4 (nights|days|evenings|times)', say: 'The detail about four nights a week is missing. Without it the claim is wider than the original.' },
            { rule: 'unlike', re: 'Le\\s*&\\s*Pham,\\s*2024|Le and Pham\\s*\\(2024', say: 'A paraphrase still needs its source: (Le & Pham, 2024) or Le and Pham (2024).' },
          ],
          good: 'No copied run of words, and the source is there. Read it again: is the meaning the same?',
          sample: { text: 'According to Le and Pham (2024), 62% of the students surveyed said that on four or more nights a week, they used social media in the half hour before bed.', why: 'The opening and the wording are new, the figure and conditions are unchanged, and the authors are named.' },
        },
      ],
    },
    {
      id: 'intext',
      name: 'In text',
      title: 'Write the in-text citations',
      say: { who: 'an', text: 'An APA 7 in-text citation is short, but even one punctuation mark can make a difference. I need four citations. Can you pick the right one for each question?' },
      blocks: [
        {
          type: 'ask',
          id: 'paren',
          question: 'You paraphrase Source A (2023). Which citation in brackets is right?',
          options: [
            { id: 'va', text: '(Nguyen and Tran, 2023)', why: 'Inside brackets, APA joins two authors with &. The word “and” is for running text.' },
            { id: 'amp', text: '(Nguyen & Tran, 2023)', right: true, why: 'Both family names joined by &, a comma, then the year. A paraphrase does not have to give a page.' },
            { id: 'one', text: '(Nguyen, 2023)', why: 'With two authors, you name both every time.' },
          ],
        },
        {
          type: 'ask',
          id: 'page',
          question: 'You copy a sentence word for word from page 38 of Source A. Which citation is right?',
          options: [
            { id: 'full', text: '(Nguyen & Tran, 2023, p. 38)', right: true, why: 'A direct quotation needs authors, year and page, so the reader can find that very sentence.' },
            { id: 'nopage', text: '(Nguyen & Tran, 2023)', why: 'This is enough for a paraphrase. A quotation also needs the page.' },
            { id: 'noyear', text: '(Nguyen & Tran, p. 38)', why: 'The page is there but the year is gone. A citation in brackets needs the year too.' },
          ],
        },
        {
          type: 'ask',
          id: 'narr',
          question: 'You want the authors of Source B inside the sentence: “... found that many students use phones late.” What goes in the gap?',
          options: [
            { id: 'amp', text: 'Le & Pham (2024)', why: 'The & is only for brackets. When the names are part of the sentence, write “and”.' },
            { id: 'inside', text: '(Le and Pham, 2024)', why: 'With the names inside brackets, “... found” has no subject left.' },
            { id: 'va', text: 'Le and Pham (2024)', right: true, why: 'This is a narrative citation: the names are part of the sentence and only the year is in brackets.' },
          ],
        },
        { type: 'read', id: 'three-read', title: 'Another article (made up)', text: ['An found one more article from 2022 by three made-up authors: Bui, Dang and Ho.'] },
        {
          type: 'ask',
          id: 'three',
          question: 'How do you cite this three-author article in brackets?',
          options: [
            { id: 'all', text: '(Bui, Dang, & Ho, 2022)', why: 'APA 7 does not list all three authors in the text. For three or more authors, write the first author’s surname followed by “et al.”' },
            { id: 'etal', text: '(Bui et al., 2022)', right: true, why: '“et al.” means “and others”. Use it from the first citation when there are three or more authors. The reference list still names them all.' },
            { id: 'two', text: '(Bui & Dang, 2022)', why: 'The reader would think there are only two authors, and the third one disappears.' },
          ],
        },
      ],
    },
    {
      id: 'list',
      name: 'The list',
      title: 'Build the reference list',
      say: { who: 'khoi', text: 'Every source you cite in the text needs a full entry in the reference list. The order is: authors, year, title, then where it was published.' },
      blocks: [
        {
          type: 'order',
          id: 'entry-a',
          title: 'Put together the entry for Source A',
          text: 'Put the pieces into APA 7 order.',
          items: [
            { id: 'journal', text: 'Journal of Youth and Learning,' },
            { id: 'year', text: '(2023).' },
            { id: 'pages', text: '34–46.' },
            { id: 'author', text: 'Nguyen, M. T., & Tran, H. P.' },
            { id: 'issue', text: '(2),' },
            { id: 'title', text: 'Social media use before bedtime and sleep quality among high school students.' },
            { id: 'volume', text: '8' },
          ],
          answer: ['author', 'year', 'title', 'journal', 'volume', 'issue', 'pages'],
          why: 'Authors, year, article title, journal, volume, issue, pages. The article title has a capital only at the start, after a colon, and on names. When you type it, put the journal name and volume in italics; the issue (2) comes straight after the volume with no space and is not in italics.',
        },
        {
          type: 'ask',
          id: 'entry-b',
          question: 'Which entry is right for Source B?',
          options: [
            { id: 'caps', text: 'Le, A. Q., & Pham, N. D. (2024). Digital Routines Among Urban Adolescents: Findings From a School-Based Survey. Vietnamese Journal of Adolescent Studies, 5(1), 12–25.', why: 'The article title has capitals on most words. APA uses sentence case: a capital at the start, after a colon, and on names.' },
            { id: 'good', text: refB, right: true, why: 'All the parts are in order, with initials, an &, and a title in sentence case.' },
            { id: 'late', text: 'Le, A. Q., & Pham, N. D. Digital routines among urban adolescents: Findings from a school-based survey. Vietnamese Journal of Adolescent Studies, 5(1), 12–25. (2024).', why: 'The year comes right after the authors, not at the end.' },
          ],
        },
        {
          type: 'order',
          id: 'alphabet',
          title: 'Put the list in alphabetical order',
          text: 'Order by the first author’s family name. Both sources are made up.',
          items: [
            { id: 'a', text: refA },
            { id: 'b', text: refB },
          ],
          answer: ['b', 'a'],
          why: 'L comes before N, so Le comes before Nguyen, even though Source A is older. Every source cited in the text is in the list, with none extra and none missing.',
        },
      ],
    },
    {
      id: 'check',
      name: 'Check it',
      title: 'What is wrong with the draft?',
      say: { who: 'linh', text: 'I drafted four sentences from our two made-up sources. Read them closely for me. I think something is off.' },
      blocks: [
        {
          type: 'sort',
          id: 'faults',
          title: 'What is wrong with each sentence?',
          kinds: [
            { id: 'cite', name: 'No citation', vi: '' },
            { id: 'quotes', name: 'No quote marks', vi: '' },
            { id: 'patch', name: 'Bad paraphrase', vi: '' },
            { id: 'claim', name: 'Overclaim', vi: 'not in the source' },
            { id: 'fine', name: 'No error', vi: '' },
          ],
          cards: [
            { id: 'one', short: 'Sentence 1', text: 'Many students use their phones before bed. This paper explores that habit.', answer: ['fine'], why: 'It introduces the topic and borrows nobody’s result yet.' },
            { id: 'two', short: 'Sentence 2', text: 'Nearly two thirds of the students surveyed reported using social media in the half hour before bed at least four nights a week.', answer: ['cite'], why: 'The words are new, but the figure belongs to Le and Pham. Add (Le & Pham, 2024).' },
            { id: 'three', short: 'Sentence 3', text: `${quoteA}.`, answer: ['quotes', 'cite'], why: 'This is copied word for word from Source A. It needs quotation marks and (Nguyen & Tran, 2023, p. 38).' },
            { id: 'four', short: 'Sentence 4', text: 'Therefore, using social media before bed makes students sleep badly (Nguyen & Tran, 2023).', answer: ['claim'], why: 'It has a citation, but Source A only says the two things go together, not that one causes the other.' },
          ],
        },
        {
          type: 'write',
          id: 'fix',
          label: 'Rewrite sentence 4 so that it matches Source A',
          hint: 'Sentence to fix: Therefore, using social media before bed makes students sleep badly (Nguyen & Tran, 2023).',
          tips: ['In Source A, what goes together with what?', 'Which word in the sentence claims a cause?'],
          max: 400,
          rules: [
            { rule: 'cause', say: '“{word}” still claims a cause. Source A only shows that two things go together.' },
            { rule: 'unlike', re: 'Nguyen\\s*&\\s*Tran,\\s*2023|Nguyen and Tran\\s*\\(2023', say: 'The fixed sentence still needs its source: (Nguyen & Tran, 2023).' },
            { rule: 'short', least: 10, say: 'The sentence has only {word} words. Say who, and what goes with what.' },
          ],
          good: 'No word claiming a cause, and the source is still there.',
          sample: { text: 'Students who said they used social media in the half hour before bed also tended to say they slept less well (Nguyen & Tran, 2023).', why: '“Also tended to” says the two go together, which is as far as the source goes.' },
        },
      ],
    },
    {
      id: 'final',
      name: 'Paragraph',
      title: 'Finish the team’s paragraph',
      say: { who: 'an', text: 'Now let’s put it together. Write a short paragraph on evening social media use and students’ sleep: one direct quotation, one paraphrased finding, all cited. The buttons under the box add the pieces you already made.' },
      blocks: [
        { type: 'read', id: 'refs', title: 'The team’s reference list', source: 'Both sources are made up', text: [refB, refA] },
        {
          type: 'write',
          id: 'paragraph',
          label: 'Your paragraph',
          hint: 'Three to five sentences. After adding pieces, join them with words of your own.',
          tips: ['Does your first sentence say what you are discussing?', 'Does every borrowed idea have its source right beside it?', 'Does your last sentence claim more than the two sources show?'],
          rows: 8,
          max: 1500,
          insert: [
            { name: 'Add the quotation', of: 'quote' },
            { name: 'Add the paraphrase', of: 'say' },
            { name: 'Insert Source A citation', of: 'paren' },
            { name: 'Insert Source B authors', of: 'narr' },
          ],
          rules: [
            { rule: 'unlike', re: '[“"][^”"]{20,}[”"]', say: 'The paragraph has no direct quotation in quotation marks yet.' },
            { rule: 'unlike', re: 'p\\.\\s*\\d', say: 'A quotation needs its page number, such as p. 38.' },
            { rule: 'unlike', re: 'Nguyen (&|and) Tran', say: 'Source A (Nguyen and Tran) is in the list but not cited in your paragraph.' },
            { rule: 'unlike', re: 'Le (&|and) Pham', say: 'Source B (Le and Pham) is in the list but not cited in your paragraph.' },
            { rule: 'like', re: '\\([^()]*(Nguyen and Tran|Le and Pham)', say: 'Inside brackets, use &, not “and”.' },
            { rule: 'like', re: '(Nguyen & Tran|Le & Pham)\\s*\\(', say: 'When the names are part of the sentence, write “and” instead of &.' },
            { rule: 'like', re: '\\.\\s*[”"]\\s*\\(', say: 'The full stop goes after the citation, not before the closing quotation mark.' },
            { rule: 'cause', say: '“{word}” claims a cause. These two sources do not show that.' },
            { rule: 'short', least: 40, say: 'The paragraph has only {word} words. Add an opening or linking sentence of your own.' },
          ],
          good: 'None of the errors we look for turned up. This only checks a few fixed things. It is not a plagiarism detector.',
          sample: {
            text: `Using a phone before bed is familiar to many students. Le and Pham (2024) found that 62% of those surveyed reported using social media in the half hour before bed on four or more nights a week. Another study noted: “${quoteA}” (Nguyen & Tran, 2023, p. 38). These two results do not show that one thing causes the other.`,
            why: 'It has the writer’s own opening, a paraphrase, a quotation, and an ending that goes no further than the evidence.',
          },
          self: ['Every source in the paragraph has an entry in the list.', 'I compared the quotation with the original word for word.', 'The list is alphabetical: Le before Nguyen.'],
        },
      ],
    },
  ],
  piece: {
    title: 'A cited paragraph and its reference list',
    name: { text: 'A cited paragraph' },
    rows: [
      { label: 'My paragraph (based on two made-up sources)', of: ['paragraph'] },
      { label: 'Reference list (made-up sources)', of: ['alphabet'] },
      { label: 'Direct quotation', of: ['quote'] },
      { label: 'Paraphrase', of: ['say'] },
      { label: 'In-text citations', of: ['paren', 'page', 'narr', 'three'] },
      { label: 'The overclaim, fixed', of: ['fix'] },
      { label: 'Which sentence needs which source', of: ['needs'] },
    ],
  },
  close: 'If you use someone else’s ideas or words, credit the source. Changing just a few words does not count as paraphrasing.',
};
export default mission;
