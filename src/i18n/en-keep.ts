import type { Same } from './same-shape.ts';
import type { footer as viFooter, keep as viKeep } from './vi-keep.ts';

export const keep: Same<typeof viKeep> = {
  ask: 'Can INQUORA save your work in this browser?',
  text: 'No ads, no tracking. If you say no, your work disappears when you close the tab.',
  more: 'What is saved',
  yes: 'Save my work',
  no: 'Do not save',
  sure: (n) => `You have ${n} saved ${n === 1 ? 'item' : 'items'}. If you choose not to save, everything disappears when you close this tab. If you still need it, press Cancel and download your work first.`,
  tabOnly: 'Your work will disappear when you close this tab.',
  change: 'Save it in this browser',
  title: 'Cookies and data',
  list: [
    'INQUORA uses no cookies. It only uses your browser’s storage to save your work, progress, nickname, language and the look you chose.',
    'This data stays in your browser on this device. INQUORA never sends it anywhere by itself. Your work only leaves when you send a link, download it or paste it somewhere else.',
    'There are no ads and no tracking tools.',
    'This site is hosted on GitHub. When you open a page, GitHub may record your IP address.',
  ],
  legend: 'Can INQUORA save your work?',
  choices: { yes: 'Save in this browser', no: 'Do not save. Your work disappears when you close the tab' },
};
export const footer: Same<typeof viFooter> = {
  pages: 'On INQUORA',
  lessons: 'Five lessons',
  made: '© 2026 JPL Innovation. INQUORA is free for every student.',
  keep: 'Cookies and data',
  rules: 'Privacy and copyright',
};
