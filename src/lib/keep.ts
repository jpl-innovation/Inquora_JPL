import type { WriteResult } from './types.ts';

// Nothing stays in this browser until the student says yes. Before that, and after a no, everything is in sessionStorage,
// which is gone when the tab closes. Work kept here before this question existed stays while it is not answered.
const PREFIX = 'inquora:';
const KEY = 'inquora:keep';
const SETTINGS = [KEY, 'inquora:theme', 'inquora:language', 'inquora:opening'];
const CHANGED = 'inquora:keep-changed';

export type Answer = 'yes' | 'no';

export const ours = (box: Storage) => Object.keys(box).filter((key) => key.startsWith(PREFIX));

/** What the student said. A no counts for this tab only, so that nothing at all is left behind. */
export function answer(): Answer | null {
  const kept = localStorage.getItem(KEY); // asked first: where storage is blocked this throws
  return sessionStorage.getItem(KEY) === 'no' ? 'no' : kept === 'yes' ? 'yes' : null;
}

/** Where to read and write now. Throws when the browser blocks storage. */
export function box(): Storage {
  const said = answer();
  return said === 'yes' || (said === null && ours(localStorage).some((key) => !SETTINGS.includes(key))) ? localStorage : sessionStorage;
}

/** Copies all of it or none of it. What it returns clears the place it came from. */
function carry(from: Storage, to: Storage): () => void {
  const keys = ours(from).filter((key) => key !== KEY);
  const before = keys.map((key) => [key, to.getItem(key)] as const);
  try {
    for (const key of keys) to.setItem(key, from.getItem(key)!);
  } catch (e) {
    for (const key of keys) to.removeItem(key); // first make room again
    for (const [key, raw] of before) if (raw !== null) to.setItem(key, raw);
    throw e;
  }
  return () => keys.forEach((key) => from.removeItem(key));
}

/** Keeps the answer and moves everything to where it now belongs. */
export function setAnswer(to: Answer): WriteResult {
  try {
    const clear = to === 'yes' ? carry(sessionStorage, localStorage) : carry(localStorage, sessionStorage);
    if (to === 'yes') {
      localStorage.setItem(KEY, 'yes');
      sessionStorage.removeItem(KEY);
    } else {
      sessionStorage.setItem(KEY, 'no');
      localStorage.removeItem(KEY);
    }
    clear();
  } catch (e) {
    return { ok: false, why: e instanceof DOMException && /quota/i.test(e.name) ? 'full' : 'blocked' };
  }
  tellAnswer();
  return { ok: true };
}

export const tellAnswer = () => void globalThis.window?.dispatchEvent(new Event(CHANGED));
export function watchAnswer(changed: () => void) {
  window.addEventListener(CHANGED, changed);
  window.addEventListener('storage', changed); // answered in another tab
  return () => {
    window.removeEventListener(CHANGED, changed);
    window.removeEventListener('storage', changed);
  };
}
