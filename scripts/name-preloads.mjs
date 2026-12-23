// Next on Windows writes `__next.home\__PAGE__.txt`, but the site asks for `__next.home.__PAGE__.txt`.
// Without this, pages still open but are never loaded ahead of a click. On other systems it finds nothing to do.
import { readdirSync, renameSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';

const list = (dir) => readdirSync(dir, { withFileTypes: true });

function flatten(dir, target) {
  for (const entry of list(dir)) {
    const from = join(dir, entry.name);
    if (entry.isDirectory()) flatten(from, `${target}.${entry.name}`);
    else renameSync(from, `${target}.${entry.name}`);
  }
  rmdirSync(dir);
}
function walk(dir) {
  for (const entry of list(dir)) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith('__next.')) flatten(path, path);
    else walk(path);
  }
}
walk(join(import.meta.dirname, '..', 'out'));
