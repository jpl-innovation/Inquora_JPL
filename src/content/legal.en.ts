import { contact, github, type LegalId, type LegalPage } from './legal.ts';
export { contact, github };

export const updated = 'Updated on 27 December 2026';
export const others = 'Read next';

export const legal: Record<LegalId, LegalPage> = {
  privacy: {
    title: 'Privacy',
    lead: 'Your work stays in your browser. INQUORA never sends it to the team or to anyone else by itself.',
    parts: [
      {
        title: 'Who makes this site',
        lines: ['INQUORA is a free learning project by JPL Innovation, a student team in Vietnam.', ['You can ask a question or report a problem publicly on ', 'GitHub Issues', contact, '. Anyone can read it and see your username, so leave out personal details and links to your work.']],
      },
      {
        title: 'What your browser saves',
        lines: [
          'Your work, drafts, progress and feedback, so you can carry on next time.',
          'The nickname and character you choose. You can leave these empty. Leave out your full name, school and phone number.',
          'Your language, light or dark mode, and whether you chose to save.',
        ],
      },
      {
        title: 'How long it stays and who can see it',
        lines: [
          'If you choose to save, your work stays until you delete it or the browser clears it.',
          'If you choose not to save, your work disappears when you close the tab, even work you saved before. Download what you need before you switch.',
          'Anyone who uses the same browser can open your work. On a shared computer, choose not to save, or delete everything when you finish.',
        ],
      },
      {
        title: 'When something leaves your device',
        lines: [
          ['When you open a page: the site is hosted on GitHub, a company in the United States. GitHub may record your IP address and a few other details of the visit, under ', 'GitHub’s privacy statement', github, '.'],
          'When you send a link to ask for feedback: the link holds a copy of your work. Anyone who has the link can read it and pass it on, even after you delete the work from your device.',
          'When you paste your work or a prompt into an AI tool: the company behind that tool receives what you paste, under its own rules.',
          'When you download or print something: from then on, that copy is yours to look after.',
        ],
      },
      { title: 'What INQUORA does not do', lines: ['No cookies, no ads, no tracking and no visitor counting.', 'No accounts, and nobody’s data is sold.'] },
      {
        title: 'See, download and delete',
        lines: [
          'You can see and edit saved work in My Research.',
          ['You can download everything, change your mind about saving or delete it all in ', 'Settings', '/settings/', '. The team has no copy, so it cannot recover or delete your work for you.'],
          'Vietnam’s Law on Personal Data Protection (No. 91/2025/QH15) gives you rights over your data. For anything GitHub records, you need to ask GitHub.',
          'If you are under 16, read this page with a parent or guardian, and ask them before you send your work to anyone.',
        ],
      },
      { title: 'If this changes', lines: ['If INQUORA adds accounts or online saving, this page will be updated first. Work already on your device will only be sent if you agree.'] },
    ],
  },
  terms: {
    title: 'Terms of use',
    lead: 'A few short rules so that everyone can learn comfortably and safely.',
    parts: [
      { title: 'Who INQUORA is for', lines: ['INQUORA is free, for high school students and anyone who wants to practise research.', 'If you are under 16, ask a parent or guardian for permission before you use this site and save your work.'] },
      { title: 'Your work belongs to you', lines: ['You keep your rights to the work you write. It is handled inside your browser so that you can see, edit and save it or make a link.', 'Download anything you want to keep for a long time. If your browser clears its data, the team cannot get your work back.'] },
      {
        title: 'When you write and share',
        lines: [
          'Keep private details, yours or anyone else’s, out of your work.',
          'Before a survey or an interview, explain how you will use the answers and ask people if they agree. When you share results, leave out names and any details that could identify them.',
          'When you use someone else’s writing, pictures or data, credit the source. Sometimes you also need the copyright owner’s permission.',
          'Comment on the work, never insult the writer, and do not send anything illegal. The team cannot see or delete what is inside a link, so the person who sends it is responsible for it.',
          'Do not try to break the site or use it to harm anyone.',
        ],
      },
      {
        title: 'INQUORA helps you practise. It does not replace your teacher',
        lines: [
          'INQUORA is free and can still contain mistakes. Check the original source and follow your teacher’s instructions.',
          'INQUORA does not promise any grade, prize or result. As far as the law allows, the team is not responsible for lost work or for harm caused by using the site.',
          'The sleep study is here for research practice. It is not medical advice.',
          'Sources, numbers and characters marked as made up are only for practice. Do not cite them in real work.',
        ],
      },
      { title: 'AI tools and other websites', lines: ['INQUORA sends nothing to any AI. If you paste a prompt into an AI tool, check its age limit and your school’s rules, then check the answer yourself.', 'Some links lead to other websites. Those sites have their own rules.'] },
      {
        title: 'Changes and the law',
        lines: [
          'The site may change, pause or close. The date at the top shows the latest update.',
          'These rules follow the law of Vietnam and do not take away any right the law gives you.',
          ['You can report a problem publicly on ', 'GitHub Issues', contact, '. Leave out personal details and links to your work.'],
        ],
      },
    ],
  },
  credits: {
    title: 'Copyright and sources',
    lead: 'INQUORA teaches you to credit your sources, so this page credits ours.',
    parts: [
      { title: 'Made by JPL Innovation', lines: ['© 2026 JPL Innovation: the lessons, exercises, drawings and design that the team created.', 'You may use, print and show those parts for learning and teaching without paying, if you name INQUORA. To sell them, use them in a business or publish them somewhere else, you need the team’s permission.',
        'Parts below that have their own licence follow that licence.'] },
      {
        title: 'The study used in the missions',
        lines: [
          ['van den Eijnden, R. J. J. M., Geurts, S. M., ter Bogt, T. F. M., van der Rijst, V. G., & Koning, I. M. (2021). Social Media Use and Adolescents’ Sleep: A Longitudinal Study on the Protective Role of Parental Rules Regarding Internet Use before Sleep. International Journal of Environmental Research and Public Health, 18(3), 1346. ', 'Read the original', 'https://doi.org/10.3390/ijerph18031346', ''],
          ['© 2021 the authors, published by MDPI, under the ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', ' licence.'],
          'INQUORA shortened, translated and rewrote it, and redrew tables and charts from its numbers. If anything differs, trust the original.',
        ],
      },
      {
        title: 'Five studies retold in short',
        lines: [
          ['Cain and Gradisar (2010), ', 'Sleep Medicine 11, 735-742', 'https://doi.org/10.1016/j.sleep.2010.02.006', ''],
          ['Woods and Scott (2016), ', 'Journal of Adolescence 51, 41-49', 'https://doi.org/10.1016/j.adolescence.2016.05.008', ''],
          ['van der Schuur et al. (2019), ', 'Health Communication 34, 552-559', 'https://doi.org/10.1080/10410236.2017.1422101', ''],
          ['Pieters et al. (2014), ', 'Behavioral Sleep Medicine 12, 427-443', 'https://doi.org/10.1080/15402002.2012.694381', ''],
          ['Scott and Woods (2019), ', 'Current Sleep Medicine Reports 5, 141-149', 'https://doi.org/10.1007/s40675-019-00148-9', ''],
          'INQUORA briefly sums up their main ideas in its own words. The team knows the last one only through the 2021 study above.',
        ],
      },
      {
        title: 'Methods and tools',
        lines: [
          ['The CRAAP Test was created by Sarah Blakeslee, Meriam Library, California State University, Chico. INQUORA rewrote the five questions, based on the ', 'original handout', 'https://library.csuchico.edu/sites/default/files/craap-test.pdf', '.'],
          ['That handout is also shared under ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', '.'],
          'APA Style belongs to the American Psychological Association. INQUORA explains how to cite in its own words, with its own examples.',
          ['The fonts Bricolage Grotesque and Be Vietnam Pro use the SIL Open Font License. The site uses React, Next.js and a few other open-source libraries, under the MIT and Apache 2.0 licences. Read ', 'the full licences', '/licences.txt', '.'],
        ],
      },
      { title: 'INQUORA is independent', lines: ['The authors, universities, publishers and companies named here do not sponsor, review or have any link with INQUORA.', 'Sources marked as made up were written by the team. Any match with a real name is a coincidence.'] },
      {
        title: 'Is something here yours?',
        lines: [
          ['Tell the team on ', 'GitHub Issues', contact, ' which page and which part to check, with a link to the original if there is one. That page is public, so do not post personal documents.'],
          'The team will look into it. If the report is right, the team will add the credit, correct that part or take it down.',
        ],
      },
    ],
  },
};
