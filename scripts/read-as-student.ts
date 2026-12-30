// Every page as a student sees it: its text, a picture on a computer and on a phone, and all the English left on Vietnamese pages.
// Build, serve on port 4180 (PORT=4180 npm start), then: node --no-warnings scripts/read-as-student.ts <an empty folder>
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { finished } from '../tests/samples.ts';

const out = process.argv[2];
if (!out) throw new Error('Say which folder the pages go to.');
for (const d of ['txt', 'pic']) mkdirSync(`${out}/${d}`, { recursive: true });
const L = (slug: string, steps: string) => steps.split(' ').map((s) => [`milestones/${slug}/?step=${s}`, `${slug}--${s}`]);
const old = 'intro concepts simulation self-assessment reflection save';
const jobs: string[][] = [
  ...['', 'home', 'community', 'simulation', 'my-research', 'words', 'settings', 'report', 'credits', 'privacy', 'terms'].map((r) => [r && r + '/', r || 'front']),
  ...['question-builder', 'evidence-challenge', 'citation-clinic', 'knowledge-brief'].flatMap((s) => L(s, old)),
  ...L('source-detective', 'read practise look-back'),
  ...L('research-report', 'lessons read-report ask literature method data write finish'),
  ...L('research-poster', 'lessons read-poster findings chart design present finish'),
  ...['topic-tree', 'evaluation-table', 'evidence-workspace', 'citation-builder', 'brief-editor'].map((s) => [`simulation/${s}/`, `tool--${s}`]),
  ...'brief-mission chart-studio citation-mission data-lab evidence-mission findings-selector literature-studio method-designer paper-detective poster-explorer question-lab question-mission report-explorer'.split(' ').map((s) => [`simulation/${s}/`, `mission--${s}`]),
];
const b = await chromium.launch({ channel: 'chrome' });
const english: Record<string, string[]> = {};
async function one([path, name]: string[], phone: boolean, full: boolean) {
  const c = await b.newContext({ viewport: phone ? { width: 390, height: 800 } : { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await c.addInitScript((data: Record<string, unknown> | null) => { sessionStorage.setItem('inquora-opened', '1'); if (data) for (const [k, v] of Object.entries(data)) localStorage.setItem(k, JSON.stringify({ v: 1, data: v })); }, full ? { 'inquora:draft:research-project:exercise': finished['research-project'] } : null);
  const p = await c.newPage();
  await p.goto('http://localhost:4180/' + path, { waitUntil: 'networkidle' });
  const save = async (id: string) => {
    await p.evaluate(() => document.querySelectorAll('main details').forEach((d) => ((d as HTMLDetailsElement).open = true)));
    if (!phone) {
      writeFileSync(`${out}/txt/${id}.txt`, `/${path}\n\n` + (await p.locator('main').innerText()));
      english[id] = await p.evaluate(() => [...document.querySelectorAll('main [lang="en"]')].map((e) => (e as HTMLElement).innerText.trim()).filter(Boolean));
    }
    await p.screenshot({ path: `${out}/pic/${id}${phone ? '-phone' : ''}.jpg`, type: 'jpeg', quality: 60, fullPage: true });
  };
  await save(name! + (full ? '--done' : ''));
  if (name!.startsWith('mission') && !phone) for (const s of await p.locator('a.tab[href^="?stage="]').evaluateAll((all: Element[]) => all.map((a) => a.getAttribute('href')))) { await p.goto(`http://localhost:4180/${path}${s}`, { waitUntil: 'networkidle' }); await save(`${name}--${s!.slice(7)}`); }
  await c.close();
}
const todo = [...jobs.flatMap((j) => [() => one(j, false, false), () => one(j, true, false)]), ...jobs.filter(([, n]) => /^research-(report|poster)--/.test(n!)).map((j) => () => one(j, false, true))];
await Promise.all(Array.from({ length: 10 }, async () => { for (let f; (f = todo.shift()); ) await f().catch((e) => console.log(e.message.slice(0, 200))); }));
writeFileSync(`${out}/english.json`, JSON.stringify(english, null, 1));
await b.close();
