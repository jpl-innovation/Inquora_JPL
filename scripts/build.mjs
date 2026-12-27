// Builds the site: Vietnamese into out/, and the same site in English into out/en/.
// On the public site (PUBLISH) English stays out until the team has ticked every page in src/i18n/english-checked.json.
import { execSync } from 'node:child_process';
import { readFileSync, renameSync, rmSync } from 'node:fs';

process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/(?=\w:)/, ''));
const checked = Object.values(JSON.parse(readFileSync('src/i18n/english-checked.json', 'utf8'))).every(Boolean);
const two = checked || !process.env.PUBLISH;
const build = (language) => {
  // Kept results are of the other language.
  execSync('npx next build', { stdio: 'inherit', env: { ...process.env, SITE_LANGUAGE: language, SITE_LANGUAGES: two ? '2' : '1' } });
};

rmSync('.next/out-vi', { recursive: true, force: true });
build('vi');
if (two) {
  renameSync('out', 'out-vi');
  try {
    build('en');
    renameSync('out', 'out-vi/en');
  } finally {
    rmSync('out', { recursive: true, force: true });
    renameSync('out-vi', 'out');
  }
}
await import('./name-preloads.mjs');
console.log(two ? 'Built in Vietnamese and English.' : 'Built in Vietnamese. English is not checked yet.');
