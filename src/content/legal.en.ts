import { contact, github, google, mail, type LegalId, type LegalPage } from './legal.ts';
export { contact, github, google, mail };

export const updated = 'Updated on 30 December 2026';
export const others = 'Read next';

export const legal: Record<LegalId, LegalPage> = {
  privacy: {
    title: 'Privacy',
    lead: 'Your work stays in your browser. INQUORA only receives something when you choose to send it or log in.',
    parts: [
      {
        title: 'Who makes this site',
        lines: ['INQUORA is a free learning project by JPL Innovation, a student team in Vietnam. The team is responsible for what you send through this site.', ['Do you have a question, or want to see or delete your information? Write to ', contact, mail, '.']],
      },
      {
        title: 'What your browser saves',
        lines: [
          'Your work, drafts, progress, highlights and feedback, so you can carry on next time.',
          'The nickname and character you choose. You can leave these empty. Leave out your full name, school and phone number.',
          'Your three first-visit answers, your language, light or dark mode, whether the notebook cover is shown, and whether you chose to save.',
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
          ['When you open a page: the site runs on GitHub Pages, a service of GitHub in the United States. GitHub records your IP address for security, under ', 'GitHub’s privacy statement', github, '.'],
          'When you send a link to ask for feedback: the link holds a copy of your work. Anyone who has the link can read it and pass it on, even after you delete the work from your device.',
          'When you paste your work or a prompt into an AI tool: the company behind that tool receives what you paste, under its own rules.',
          'When you download or print something: from then on, that copy is yours to look after.',
          'When you send a report, send your three answers, log in or use Community: the next four parts say what INQUORA receives.',
        ],
      },
      {
        title: 'When you send a report',
        lines: [
          'INQUORA receives the kind of problem, what you wrote, the language you use and the time. When you report something broken, wrong or confusing, the address of the page you were on, the name of your browser, your operating system and your screen size can go with it. The box for these details is ticked at first. You see them before you send and can untick the box to leave them out.',
          'Your name and email are not part of a report. The team uses reports to fix the site and keep learners safe, and deletes them when they are no longer needed, after 12 months at the latest.',
          'Because a report has no name, the team cannot tell which one is yours. If you want it deleted sooner, email the team and say what you sent and when.',
        ],
      },
      {
        title: 'When you send your three answers',
        lines: [
          'On your first visit, INQUORA asks three questions so it can suggest a lesson. Your answers are only sent to the team if you tick the box yourself. Only the language you use and the time go with them, not your nickname.',
          'The team uses the answers to decide which lessons to make next, and deletes them after 12 months at the latest.',
          'If you log in, your three answers are also kept in your account, even if you left that box empty.',
        ],
      },
      {
        title: 'When you log in with Google',
        lines: [
          'You do not need an account to learn here. If you want, you can log in with a Google account. If you are under 16, a parent or guardian needs to read this and agree first.',
          'Google tells INQUORA the name, email address and profile picture of the account you choose. INQUORA never sees your password. The login window belongs to Google, and Google uses cookies there under its own rules.',
          'Your work, progress, highlights, feedback, nickname and three first-visit answers are copied to your account, so you can open them on another device. INQUORA does not use them for anything else.',
          'INQUORA also keeps your answer about who agreed, you or a parent or guardian, and the date of this page at that time. It shows the team which version of this page that answer was about.',
          'On a shared computer, at school or in an internet cafe, open INQUORA in an incognito window before you log in. When you close every incognito window, the browser keeps none of your work and logs you out of Google. Files you downloaded stay on the computer.',
          ['You can delete your account at any time in ', 'Settings', '/settings/', '. All the work in it is deleted too. Google may need up to 180 days to remove every backup copy.'],
        ],
      },
      {
        title: 'When you use Community',
        lines: [
          'The INQUORA team is still testing posts in Community, so this part is not open to everybody. When it opens, only people who are logged in can read and post.',
          'INQUORA keeps the posts, replies and profile you send, the name you choose to show, the time you sent it and your account ID. Your email address is not shown in Community.',
          'The team reads every post, reply and profile before others see it. Once it is approved, every logged-in member can read it, and could copy it or take a screenshot.',
          'A profile is optional. If you are 16 or older, you can add a link to your LinkedIn or Facebook. Other members can then see what you share publicly on that page, which may include your real name and photo.',
          'When you report a post in Community, the report includes a link to that post so the team can find it. Untick the box to leave the link out.',
          'You can delete your posts and replies at any time. When you delete your account, everything you sent in Community is deleted too.',
        ],
      },
      {
        title: 'Who keeps what you sent',
        lines: [
          ['Reports, answers and the work in accounts are kept in Firebase, a Google service, on servers in Singapore. When you send something or log in, Google also receives your IP address. Login details are processed in the United States, and the IP address from a login is kept for a few weeks, as described on ', 'Firebase’s privacy page', google, '.'],
          'Nobody can see this data through the website. The people who run INQUORA can open it in Firebase, and they only open the work in your account if you ask them to, if they need to fix a problem, or if the law requires it.',
        ],
      },
      { title: 'What INQUORA does not do', lines: ['No cookies, no ads, no tracking and no visitor counting.', 'INQUORA never sells anyone’s data.'] },
      {
        title: 'See, download and delete',
        lines: [
          'You can see and edit saved work in My Research.',
          ['You can download everything, change your mind about saving or delete it all in ', 'Settings', '/settings/', '. If you have no account, the team has no copy, so it cannot recover or delete your work for you.'],
          'Vietnam’s Law on Personal Data Protection (No. 91/2025/QH15) gives you rights over your data, such as seeing it, correcting it, deleting it and withdrawing your consent. To use them, email the team. For anything GitHub or Google records for itself, you need to ask them.',
          'If you are under 16, read this page with a parent or guardian, and get their permission before you save work, send your answers, send a report, log in or share your work. They can also use the rights above for you.',
          'If something makes you feel unsafe, you can always report it straight away, without asking first.',
        ],
      },
      { title: 'If this changes', lines: ['This page will be updated before INQUORA stores or receives anything new. If your consent is needed, INQUORA will ask you again.'] },
    ],
  },
  terms: {
    title: 'Terms of use',
    lead: 'A few short rules so that everyone can learn comfortably and safely.',
    parts: [
      { title: 'Who INQUORA is for', lines: ['INQUORA is free, for high school students and anyone who wants to practise research.', 'If you are under 16, ask a parent or guardian for permission before you use this site, save your work or log in.'] },
      { title: 'Your work belongs to you', lines: ['You keep your rights to the work you write. It is handled inside your browser so that you can see, edit and save it or make a link. If you log in, INQUORA keeps another copy so you can open it on a different device.', 'Download anything you want to keep for a long time. If you have no account and your browser clears its data, the team cannot get your work back.'] },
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
          ['Something wrong? Tell the team on the page ', 'Report a problem', '/report/', '.'],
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
          ['INQUORA also keeps a copy of the ', 'full paper (PDF)', '/ijerph-18-01346-v3.pdf', ', exactly as it was published.'],
          'INQUORA shortened, translated and rewrote it, and redrew tables and charts from its numbers. If anything differs, trust the original.',
        ],
      },
      {
        title: 'Short summaries of five studies',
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
        title: 'Three sentences quoted in The Citation Clinic',
        lines: [
          ['Buckhalt (2011), ', 'Child Development Perspectives 5(1), 59-65', 'https://doi.org/10.1111/j.1750-8606.2010.00151.x', ''],
          ['Nguyễn Tuấn Anh, Dương Quý Sỹ and Đào Xuân Vinh (2024), ', 'TCNCYH 178(5), 276-285', 'https://doi.org/10.52852/tcncyh.v178i5.2351', ''],
          ['Trần Ngọc Trúc Quỳnh, Kim Xuân Loan and Mai Thị Thanh Thúy (2016), ', 'Y Hoc TP. Ho Chi Minh 20 (Suppl. 1), 261-267', 'https://tapchiyhoctphcm.vn/upload/2016/20%201y%20te%20cong%20cong/261.pdf', ''],
          'One sentence is quoted from each paper, with its source, to practise citing. The English page shows our own translation of the two Vietnamese ones. The copyright belongs to the authors and journals. The INQUORA team wrote the right and wrong examples around them.',
        ],
      },
      {
        title: 'Methods and tools',
        lines: [
          ['The CRAAP Test was developed by Sarah Blakeslee and her colleagues at the Meriam Library, California State University, Chico. INQUORA rewrote the five questions, based on the ', 'original handout', 'https://library.csuchico.edu/sites/default/files/craap-test.pdf', '.'],
          ['That handout is also shared under ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', '.'],
          'APA Style belongs to the American Psychological Association. INQUORA explains how to cite in its own words, with its own examples.',
          ['The fonts Bricolage Grotesque and Be Vietnam Pro use the SIL Open Font License. The site uses React, Next.js, Firebase and a few other open-source libraries, under the MIT and Apache 2.0 licences. Read ', 'the full licences', '/licences.txt', '.'],
          'The Google logo on the login button is a trademark of Google LLC, used under Google’s guidelines.',
        ],
      },
      { title: 'INQUORA is independent', lines: ['The authors, universities, publishers and companies named here do not sponsor, review or have any link with INQUORA.', 'Sources marked as made up were written by the team. Any match with a real name is a coincidence.'] },
      {
        title: 'Is something here yours?',
        lines: [
          ['Write to ', contact, mail, ' and tell the team which page and which part to check, with a link to the original if there is one.'],
          'The team will look into it. If the report is right, the team will add the credit, correct that part or take it down.',
        ],
      },
    ],
  },
};
