// The look is a setting of this browser, not a student's work: it is kept beside it but never goes into the backup file.
import { box } from './keep.ts';

const KEY = 'inquora:theme';

/**
 * Runs in the page's head, before anything is painted: the saved choice first, then what the device asks for, also when that
 * changes in the evening. When something else changed the page first, like a browser extension, React draws it again and the
 * look is gone from it: then it is put back.
 */
export const themeScript =
  `(function(){var r=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');` +
  `function f(){var s;try{s=sessionStorage.getItem('${KEY}')||localStorage.getItem('${KEY}')}catch(e){}r.dataset.theme=s==='dark'||s==='light'?s:m.matches?'dark':'light'}f();m.addEventListener('change',f);` +
  `new MutationObserver(function(){if(!r.dataset.theme)f()}).observe(r,{attributeFilter:['data-theme']})})()`;

export const isDark = () => document.documentElement.dataset.theme === 'dark';
export function watchTheme(changed: () => void) {
  const seen = new MutationObserver(changed);
  seen.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => seen.disconnect();
}

export type Look = 'light' | 'dark' | 'device';
/** What the student chose. Without a choice the device decides. */
export function chosenLook(): Look {
  try {
    const kept = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY);
    if (kept === 'light' || kept === 'dark') return kept;
  } catch {
    // blocked: nothing can be kept, so the device decides
  }
  return 'device';
}
export const setTheme = (dark: boolean, from: Element) => setLook(dark ? 'dark' : 'light', from);

/** Changes the look, spreading from the middle of `from` where the browser can do that. */
export function setLook(look: Look, from: Element) {
  const root = document.documentElement;
  const dark = look === 'dark' || (look === 'device' && matchMedia('(prefers-color-scheme: dark)').matches);
  const change = () => void (root.dataset.theme = dark ? 'dark' : 'light');
  try {
    for (const place of [localStorage, sessionStorage]) place.removeItem(KEY);
    if (look !== 'device') box().setItem(KEY, look);
  } catch {
    // blocked: the look changes for this page only
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const { left, top, width, height } = from.getBoundingClientRect();
  root.style.setProperty('--from-x', `${left + width / 2}px`);
  root.style.setProperty('--from-y', `${top + height / 2}px`);
  root.dataset.changing = '';
  const running = document.startViewTransition(change);
  running.ready.catch(() => {}); // pressed again before it began
  void running.finished.finally(() => delete root.dataset.changing);
}
