import { box } from './keep.ts';
import type { MissionId } from './missions/ids.ts';
import type { MilestoneSlug, Start } from './types.ts';

// The first visit: what a student says about themselves, what INQUORA suggests, and the notebook cover that opens the site.

const FOLDER = process.env.SITE_FOLDER ?? '';
const KEY = 'inquora:opening'; // a setting of this browser: 'off' when the student does not want the cover
const SEEN = 'inquora-opened'; // for this tab only. Not one of the `inquora:` items, which may move into the browser

const lessonFor: Record<NonNullable<Start['start']>, MilestoneSlug> = {
  question: 'question-builder', sources: 'source-detective', evidence: 'evidence-challenge', writing: 'citation-clinic', project: 'research-report', unsure: 'question-builder',
};
export const missionFor: Record<MilestoneSlug, MissionId> = {
  'question-builder': 'question-mission', 'source-detective': 'paper-detective', 'evidence-challenge': 'evidence-mission', 'citation-clinic': 'citation-mission',
  'knowledge-brief': 'brief-mission', 'research-report': 'report-explorer', 'research-poster': 'poster-explorer',
};

/** The lesson that fits what the student said, and whether to practise first: someone who has done research before may. */
export const suggest = ({ level, start }: Start): { lesson: MilestoneSlug; practiseFirst: boolean } | null =>
  start ? { lesson: lessonFor[start], practiseFirst: level === 'some' } : null;

export const isAnswered = (start: Start | null): start is Required<Start> => Boolean(start?.level && start.work && start.start);

/**
 * Runs in the page's head, after the language script. On the front page and Home, once in a tab, it asks for the cover:
 * 'first' for someone who was never asked, 'again' for everyone else. Not for a link into the page, nor when the language
 * changes. The cover opens by itself (styles/start.css), so a page whose scripts are slow or missing is never hidden.
 */
export const openingScript =
  `(function(){var r=document.documentElement,l=location;` +
  `if(l.hash||window.__came!==undefined||r.style.visibility||!/^(\\/en)?\\/(home\\/)?$/.test(l.pathname.slice(${FOLDER.length})))return;` +
  `try{var s=sessionStorage,g=function(k){return s.getItem(k)||localStorage.getItem(k)};` +
  `if(s.getItem('${SEEN}')||g('${KEY}')==='off')return;s.setItem('${SEEN}','1');` +
  `r.dataset.fact=Math.floor(Math.random()*4);r.dataset.opening=g('inquora:start')?'again':'first';` +
  `setTimeout(function(){if(r.dataset.opening==='first')delete r.dataset.opening},6000);` + // nothing else came: the page can be scrolled again
  `var n=JSON.parse(g('inquora:me')||'{}').data;if(n&&n.name)r.style.setProperty('--hi',JSON.stringify(String(n.name)))}catch(e){}})()`;

export type Cover = 'on' | 'off';
export function chosenCover(): Cover {
  try {
    return (sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY)) === 'off' ? 'off' : 'on';
  } catch {
    return 'on';
  }
}
export function setCover(to: Cover) {
  try {
    for (const place of [localStorage, sessionStorage]) place.removeItem(KEY);
    if (to === 'off') box().setItem(KEY, to);
  } catch {
    // blocked: then the cover is never shown anyway
  }
}

const ASK = 'inquora:ask';
/** Opens the three questions from a button on the page (components/start/opening.tsx). */
export const askAgain = () => void window.dispatchEvent(new Event(ASK));
export function onAsk(run: () => void) {
  window.addEventListener(ASK, run);
  return () => window.removeEventListener(ASK, run);
}
