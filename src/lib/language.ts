import { box } from './keep.ts';
import type { Lang } from './types.ts';

// The site is built once for each language: Vietnamese at /, English at /en/. Both read the same saved work,
// so changing language is a move to the same page and step in the other folder.
const KEY = 'inquora:language'; // a setting of this browser, like the look: never in the backup file
const COMING = 'inquora:turning'; // where the student was, when, and whether a focus ring showed, for the page that opens
// Only a change of language is a view transition: both pages are given this rule for that one load (styles/motion.css).
const RULE = '@view-transition{navigation:auto;types:lang}';
const CAN = 'selector(:active-view-transition-type(lang))';
const CALM = '(prefers-reduced-motion: reduce)';
declare global {
  interface Window {
    __came?: number;
    __menu?: string;
  }
}
const FOLDER = process.env.SITE_FOLDER ?? '';
const LANGUAGE = (process.env.SITE_LANGUAGE ?? 'vi') as Lang;
export const twoLanguages = process.env.SITE_LANGUAGES === '2';

/** The same page in the other language. */
export function addressIn(to: Lang, { pathname, search, hash }: Pick<Location, 'pathname' | 'search' | 'hash'>, folder = FOLDER): string {
  const page = pathname.slice(folder.length).replace(/^\/en(?=\/|$)/, '') || '/';
  return `${folder}${to === 'en' ? '/en' : ''}${page}${search}${hash}`;
}

/**
 * Runs in the page's head. Someone who chose the other language goes there before a word is seen (and sees this page after a
 * second if that fails). A wrong address under /en/ gets the English "no such page": a free host only knows the Vietnamese one.
 *
 * After a change of language it also gives the place and the focus back before the first picture of the page: rendering waits
 * for #page-end (app/layout.tsx), for 800ms at most.
 */
export const languageScript = twoLanguages
  ? `(function(){var f=${JSON.stringify(FOLDER)},l=location,p=l.pathname,e=p.indexOf(f+'/en/')===0,m=${JSON.stringify(LANGUAGE)},c,t;try{c=sessionStorage.getItem('${KEY}')||localStorage.getItem('${KEY}')}catch(x){}` +
    `if(e&&m==='vi')t=f+'/en/404.html';else if(c==='en'&&m==='vi')t=f+'/en'+p.slice(f.length)+l.search+l.hash;else if(c==='vi'&&m==='en')t=f+p.slice(f.length+3)+l.search+l.hash;` +
    `if(t){var s=document.documentElement.style;s.visibility='hidden';setTimeout(function(){s.visibility=''},1000);l.replace(t)}})();` +
    `(function(){var d=document,v;try{v=sessionStorage.getItem('${COMING}');sessionStorage.removeItem('${COMING}')}catch(x){}` +
    `if(!v)return;v=v.split(',');if(Date.now()-v[1]>1e4)return;var y=window.__came=+v[0],m=window.__menu=v[3];` +
    `function add(e){return d.head.appendChild(d.createElement(e))}` +
    `var w=add('link');w.rel='expect';w.href='#page-end';w.setAttribute('blocking','render');setTimeout(function(){w.remove()},800);` +
    `if(window.CSS&&CSS.supports('${CAN}')&&!matchMedia('${CALM}').matches){var r=add('style');r.textContent='${RULE}';` +
    `addEventListener('pagereveal',function(e){function x(){r.remove()}e.viewTransition?e.viewTransition.finished.then(x,x):x()})}` +
    // at the first picture, when the styles are in: before them the place would be measured on a bare page
    `function a(){if(!d.getElementById('page-end'))return addEventListener('DOMContentLoaded',a,{once:true});scrollTo({top:y,behavior:'instant'});if(m)d.querySelector('body>header').setAttribute('data-shown','');var b=d.querySelector('.languages [aria-pressed="true"]');b&&b.focus({preventScroll:true,focusVisible:v[2]==='true'})}` +
    `addEventListener('onpagereveal' in window?'pagereveal':'DOMContentLoaded',a,{once:true})})();`
  : '';

const menu = () => document.querySelector<HTMLElement>('body > header')!;

/** Moves to the other language after the knob has had its start. What it returns calls that off. */
export function turnTo(to: Lang): () => void {
  const calm = matchMedia(CALM).matches;
  // The rule goes in before the wait: added in the same moment as the move, the browser may not have read it yet.
  let rule: HTMLStyleElement | undefined;
  if (!calm && CSS.supports(CAN)) {
    rule = document.head.appendChild(document.createElement('style'));
    rule.id = 'lang-turn';
    rule.textContent = RULE;
  }
  const timer = window.setTimeout(() => {
    try {
      for (const place of [localStorage, sessionStorage]) place.removeItem(KEY);
      box().setItem(KEY, to);
      sessionStorage.setItem(COMING, `${window.scrollY},${Date.now()},${document.activeElement?.matches(':focus-visible') ?? false},${menu().hasAttribute('data-shown') ? 'shown' : ''}`);
    } catch {
      // blocked: the page still opens in the other language, from the top
    }
    window.location.assign(addressIn(to, window.location));
  }, calm ? 0 : 110);
  return () => {
    window.clearTimeout(timer);
    rule?.remove();
  };
}

/**
 * After a change of language: keeps to the place the student was at while the page is still growing, because a lesson is
 * drawn only after the page has opened. Ends after a second, or as soon as the student does something. Returns how to stop.
 */
export function keepPlace(): () => void {
  const y = window.__came ?? 0;
  delete window.__came;
  const shown = window.__menu;
  if (!y) return () => {};
  const grown = new ResizeObserver(() => {
    if (window.scrollY >= y) return;
    window.scrollTo({ top: y, behavior: 'instant' });
    if (shown) menu().setAttribute('data-shown', '');
  });
  const theirs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const stop = () => {
    grown.disconnect();
    window.clearTimeout(timer);
    for (const name of theirs) window.removeEventListener(name, stop);
  };
  const timer = window.setTimeout(stop, 1000);
  for (const name of theirs) window.addEventListener(name, stop, { passive: true });
  grown.observe(document.body);
  return stop;
}
