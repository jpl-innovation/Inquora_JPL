import type { Report } from './firebase.ts';

// What goes along with a report, and nothing of the student in it.
const FOLDER = process.env.SITE_FOLDER ?? '';

/** The page a report is about: its name and the step of a lesson. Never the number of saved work, nor what is behind a #. */
export function pageOf({ pathname, search }: Pick<Location, 'pathname' | 'search'>, folder = FOLDER): string {
  const page = pathname.slice(folder.length).replace(/^\/en(?=\/|$)/, '') || '/';
  const step = new URLSearchParams(search).get('step');
  const post = new URLSearchParams(search).get('post'); // the team has to find the post that somebody reports
  const all = step && /^[a-z-]+$/.test(step) ? `${page}?step=${step}` : page === '/community/' && post && /^[0-9a-f]{32}$/.test(post) ? `${page}?post=${post}` : page;
  return /^\/[a-z0-9/-]*(\?step=[a-z-]+|\?post=[0-9a-f]{32})?$/.test(all) && all.length <= 100 ? all : ''; // the same rule as in firebase/firestore.rules
}

const APPS: [RegExp, string][] = [[/Zalo/i, 'Zalo'], [/FBA[NV]|Messenger/, 'Facebook'], [/Instagram/, 'Instagram'], [/TikTok|musical_ly|Bytedance/i, 'TikTok'], [/\bLine\//, 'Line']];
const BROWSERS: [RegExp, string][] = [
  [/(?:Edg|EdgA|EdgiOS)\/(\d+)/, 'Edge'], [/OPR\/(\d+)/, 'Opera'], [/coc_coc_browser\/(\d+)/, 'Coc Coc'], [/SamsungBrowser\/(\d+)/, 'Samsung Internet'],
  [/(?:Firefox|FxiOS)\/(\d+)/, 'Firefox'], [/(?:Chrome|CriOS)\/(\d+)/, 'Chrome'], [/Version\/(\d+).*Safari/, 'Safari'],
];
const SYSTEMS: [RegExp, string][] = [[/Android/, 'Android'], [/iPhone|iPad|iPod/, 'iOS'], [/Windows/, 'Windows'], [/CrOS/, 'ChromeOS'], [/Mac OS X/, 'macOS'], [/Linux/, 'Linux']];

/** The app whose own small browser this is, or null in a real browser. */
export const inApp = (agent: string): string | null => APPS.find(([is]) => is.test(agent))?.[1] ?? null;

/** "Chrome 143, Windows, 1280 x 800" */
export function deviceOf(agent: string, width: number, height: number): string {
  const app = inApp(agent);
  const browser = BROWSERS.map(([is, name]) => [name, is.exec(agent)?.[1]] as const).find(([, version]) => version);
  const system = SYSTEMS.find(([is]) => is.test(agent))?.[1];
  return [app, browser?.join(' '), system, `${width} x ${height}`].filter(Boolean).join(', ');
}

/** What is being written stays while the student looks at another page. Gone when the tab closes. */
export const unsent = { kind: null as Report['kind'] | null, message: '' };
export const forgetReport = () => void Object.assign(unsent, { kind: null, message: '' });

let from = '';
/** Called by the link to the report page, on the page it is pressed on. */
export function leaveFrom() {
  const page = pageOf(location);
  if (!page.startsWith('/report/')) from = page;
}
export const cameFrom = () => from;
