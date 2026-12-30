import type { Auth, User } from 'firebase/auth';
import { accountState, NOTICE, setAccountState, type AccountState, type Yes } from './account-state.ts';
import { firebase, HOST, PLACE } from './firebase.ts';
import { answer, watchAnswer } from './keep.ts';
import { forgetReport } from './report.ts';
import { pack, unpack } from './share.ts';
import { allItems, bring, countDrafts, eraseAll, listSaved, readItem, readLink, whenWritten, writeLink } from './storage.ts';
import { agree, code, differ, isNewer, merge, type Items } from './sync.ts';

// A student's work in their own account: one document that holds everything, packed, which only they can open (firestore.rules).
// The work in the browser stays the one the pages use. This matches the two whenever something changes (lib/sync.ts).

const MOST = 900_000; // characters, the same as in firestore.rules
const UNPACKED = 20_000_000;
const GAP = 60_000; // at most one match a minute, unless the student asks
const mine = (user: User) => `${PLACE}/people/${user.uid}`;

// ---- Google's login, loaded when somebody needs it ----

let auth: Promise<Auth> | undefined;
/** `soonPopup` lets it prepare the window of Google, because phones only open one right after a press. */
function load(soonPopup = false): Promise<Auth> {
  auth ??= (async () => {
    const [{ initializeApp, getApps }, sdk] = await Promise.all([import('firebase/app'), import('firebase/auth')]);
    // the login lives as long as the work does: until logging out, or until the tab closes
    const place = () => (answer() === 'yes' ? sdk.browserLocalPersistence : sdk.browserSessionPersistence);
    const it = sdk.initializeAuth(getApps()[0] ?? initializeApp(firebase), { persistence: place(), ...(soonPopup && { popupRedirectResolver: sdk.browserPopupRedirectResolver }) });
    it.languageCode = document.documentElement.lang;
    watchAnswer(() => void it.setPersistence(place()));
    await it.authStateReady();
    if (it.currentUser && !readLink()?.signedIn) await it.signOut(); // the page was left in the middle of logging in
    return it;
  })().catch((e: unknown) => {
    auth = undefined; // no connection: the next try loads it again
    throw e;
  });
  return auth;
}
export const prepare = () => load(true).then(() => true, () => false);

async function google(prompt: Record<string, string>) {
  const sdk = await import('firebase/auth');
  const provider = new sdk.GoogleAuthProvider();
  provider.setCustomParameters(prompt);
  return { sdk, provider };
}

/** What is here may belong to somebody else: work that was made without an account, or anything at all after another account. */
export function mayBeElses(uid: string): boolean {
  const link = readLink();
  return link ? link.uid !== uid && Object.keys(allItems() ?? {}).length > 0 : listSaved().records.length + countDrafts() > 0;
}

let agreed = ''; // who said yes to what, at the login of just now

export async function logIn(yes: Yes): Promise<'done' | 'blocked' | 'left' | 'failed'> {
  agreed = `${yes} ${NOTICE}`;
  try {
    const [it, { sdk, provider }] = await Promise.all([load(true), google({ prompt: 'select_account' })]); // a shared computer may have somebody else's account open
    const { user } = await sdk.signInWithPopup(it, provider, sdk.browserPopupRedirectResolver);
    listen();
    if (!mayBeElses(user.uid)) await connect();
    else if ((await write(user, {}, null)).status === 403) await refuse(user, (await ask(user, HOST + mine(user))).status === 404); // login is closed: gone before anything is asked
    else setAccountState({ is: 'mine?', email: user.email ?? '', at: null, waiting: [] });
    return 'done';
  } catch (e) {
    if (auth && !readLink()?.signedIn) await (await auth).signOut().catch(() => {}); // the connection was lost after Google: nobody stays half logged in
    const why = (e as { code?: string }).code ?? '';
    return why === 'auth/popup-blocked' ? 'blocked' : /popup-closed-by-user|cancelled-popup-request|user-cancelled/.test(why) ? 'left' : 'failed';
  }
}

/** The work in this browser belongs to whoever is logged in now. */
export async function connect() {
  const user = (await load()).currentUser!;
  const before = readLink();
  writeLink(before?.uid === user.uid ? { ...before, signedIn: true, agreed } : { uid: user.uid, signedIn: true, agreed, at: null, base: {} });
  if (!readLink()?.signedIn) return setAccountState({ is: 'noRoom', email: user.email ?? '', at: null, waiting: [] }); // not even for that
  await sync();
}

/** The account holds everything that is in this browser now. Another tab may have written since the last match. */
function isAllIn() {
  const link = readLink();
  const here = allItems();
  return Boolean(here && link?.signedIn && Object.entries(here).every(([key, item]) => link.base[key] === code(item) || (!isNewer(item) && readItem(key, item) === null)));
}

export async function logOut(erase: boolean): Promise<'done' | 'choose' | 'notSaved' | 'failed'> {
  if (readLink()?.signedIn) await sync(); // the newest work first
  const now = accountState();
  if (erase && now?.waiting.length) return 'choose';
  if (erase && now?.is !== 'saved' && now?.is !== 'noRoom') return 'notSaved';
  if (erase && !isAllIn()) await sync();
  if (erase && !isAllIn()) return 'notSaved';
  try {
    await (await load()).signOut();
  } catch {
    return 'failed';
  }
  const link = readLink();
  const isSafe = isAllIn(); // logging out took a moment too
  if (erase && isSafe) eraseAll();
  else if (link) writeLink({ ...link, signedIn: false });
  forgetReport();
  setAccountState(null);
  return erase && !isSafe ? 'notSaved' : 'done';
}

/** The account and everything in it. The work in this browser stays. */
export async function deleteAccount(): Promise<boolean> {
  try {
    const it = await load(true);
    const user = it.currentUser!;
    const { sdk, provider } = await google({ login_hint: user.email ?? '' });
    await sdk.reauthenticateWithPopup(user, provider, sdk.browserPopupRedirectResolver); // so that nobody else can do it on an open computer
    await queue;
    if (!(await (await import('./forum.ts')).removeAll(user.uid))) return false;
    const link = readLink();
    writeLink(null); // nothing is sent any more
    const gone = await alone(() => ask(user, HOST + mine(user), { method: 'DELETE' })).catch(() => null);
    if (!gone?.ok) {
      writeLink(link);
      return false;
    }
    await sdk.deleteUser(user);
    setAccountState(null);
    return true;
  } catch {
    return false;
  }
}

// ---- matching ----

let queue: Promise<void> = Promise.resolve();
let timer: ReturnType<typeof setTimeout> | undefined;
let due = Infinity;
let last = 0;
let versions = new Map<string, { here: string; there: string }>(); // of the drafts that wait for a choice

const ask = async (user: User, url: string, init: RequestInit = {}) =>
  fetch(url, { ...init, headers: { authorization: `Bearer ${await user.getIdToken()}` }, credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(20_000) });

/** Asks the database something as the person who is logged in here. */
export async function asMe(url: string, init?: RequestInit) {
  const user = (await load()).currentUser;
  if (!user) throw new Error('nobody is logged in');
  return ask(user, url, init);
}

/** Puts these items in the account, unless another device was there since `doc` was read. */
const write = async (user: User, items: Items, doc: { updateTime: string } | null) => {
  const work = await pack(items);
  if (work.length > MOST) return { ok: false, status: 413 };
  const link = readLink();
  return ask(user, `${HOST}${PLACE}:commit`, {
    method: 'POST',
    body: JSON.stringify({
      writes: [{
        update: { name: mine(user), fields: { work: { stringValue: work }, agreed: { stringValue: link?.signedIn ? link.agreed : agreed } } },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: doc ? { updateTime: doc.updateTime } : { exists: false },
      }],
    }),
  });
};

const say = (user: User, change: Partial<AccountState>) => setAccountState({ is: 'saving', at: readLink()?.at ?? null, waiting: [], ...accountState(), email: user.email ?? '', ...change });

/** While somebody types, or reads in a window, nothing may change under their hands. */
const isBusy = () => Boolean(document.activeElement?.matches('textarea, iframe, input:not([type="radio"], [type="checkbox"], [type="file"])') || document.querySelector('dialog[open], [data-busy]'));

function soon(wait: number) {
  const at = Math.max(Date.now() + wait, last + GAP);
  if (at >= due) return;
  clearTimeout(timer);
  due = at;
  timer = setTimeout(() => void sync(), at - Date.now());
}

let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  whenWritten((key) => soon(key.startsWith('progress:') ? 300_000 : 5000)); // an open lesson counts its time every 15 seconds
  document.addEventListener('visibilitychange', () => {
    if (document.hidden ? due < Infinity : Date.now() - last > GAP) void sync();
  });
  window.addEventListener('online', () => void sync());
}

/** Opens the account again on a new page. */
export function resume() {
  listen();
  return sync();
}

export const sync = () => (queue = queue.then(run, run));
/** One tab at a time. */
const alone = async <T>(job: () => Promise<T>): Promise<T> => (navigator.locks ? navigator.locks.request('inquora-account', job) : job());

async function run() {
  if (!readLink()?.signedIn) return;
  clearTimeout(timer);
  due = Infinity;
  const it = await load().catch(() => null);
  const link = readLink();
  if (!link?.signedIn) return;
  const user = it?.currentUser;
  if (it && user?.uid !== link.uid) return end(user?.email ?? accountState()?.email ?? '');
  try {
    if (!it || !user) throw new Error('offline');
    say(user, { is: 'saving' });
    await alone(() => match(user));
  } catch {
    if (it && !it.currentUser) return end(accountState()?.email ?? '');
    setAccountState({ at: link.at, email: '', waiting: [], ...accountState(), is: 'offline' });
    soon(GAP);
  }
  last = Date.now();
}

/** Logged out by Google: the account was deleted on another device, or its password changed. */
function end(email: string) {
  const link = readLink();
  if (link) writeLink({ ...link, signedIn: false });
  setAccountState({ is: 'ended', email, at: link?.at ?? null, waiting: [] });
}

const isItems = (x: unknown): x is Items => typeof x === 'object' && x !== null && !Array.isArray(x);

async function match(user: User) {
  /** Null when somebody logged out or deleted everything here, maybe in another tab. Asked again after every wait. */
  const linked = () => {
    const link = readLink();
    return link?.signedIn && link.uid === user.uid ? link : null;
  };
  for (let turn = 0; turn < 5; turn++) {
    const got = await ask(user, HOST + mine(user));
    if (!got.ok && got.status !== 404) throw new Error(`read ${got.status}`);
    const doc = got.ok ? ((await got.json()) as { fields?: { work?: { stringValue?: string } }; updateTime: string }) : null;
    const there = doc ? await unpack(doc.fields?.work?.stringValue ?? '', UNPACKED) : {};
    if (!isItems(there)) return say(user, { is: 'unreadable' });
    const isEmptied = !Object.keys(there).length && Object.keys(linked()?.base ?? {}).length > 0;
    if (!doc && isEmptied) await user.getIdToken(true); // fails and logs out when the account itself is gone
    const link = linked();
    if (!link) return setAccountState(null);
    let base = isEmptied ? {} : link.base; // an account with nothing in it takes nothing away here: what is here goes in again
    const here = allItems(true);
    if (!here) throw new Error('blocked');

    const plan = merge(here, there, base);
    versions = new Map(plan.waiting.map((key) => [key, { here: code(here[key]), there: code(there[key]) }]));
    const waiting = plan.waiting.map((key) => {
      const [a, b] = differ(readItem(key, here[key]), readItem(key, there[key]));
      return { key, here: a, there: b };
    });
    const free = plan.here.size === 0 || !isBusy();
    const taken = free && (plan.here.size === 0 || bring(plan.here).ok);
    base = agree(plan, there, taken, base);
    writeLink({ ...link, base });

    if (!doc || code(plan.there) !== code(there)) {
      const put = await write(user, plan.there, doc);
      if (put.status === 413) return say(user, { is: 'full', waiting });
      if (put.status === 403) return refuse(user, !doc);
      if ([400, 404, 409].includes(put.status)) continue; // another device was faster: look again
      if (!put.ok) throw new Error(`write ${put.status}`);
      if (!linked()) return setAccountState(null);
      base = agree(plan, plan.there, taken, base);
    }
    const at = new Date().toISOString();
    writeLink({ ...link, at, base });
    say(user, { is: free && !taken ? 'noRoom' : 'saved', at, waiting });
    if (!free) soon(15_000); // the rest comes in when the student has put the pen down
    return;
  }
  throw new Error('no end');
}

/** The database takes nothing more: login was closed (firebase/README.md). Nothing stays of somebody new, the new account goes again too. */
async function refuse(user: User, isNew: boolean) {
  const email = user.email ?? '';
  writeLink(null);
  if (isNew) await user.delete().catch(() => {});
  await (await load()).signOut();
  setAccountState({ is: 'closed', email, at: null, waiting: [] });
}

/** Which version of a draft to keep. The other one goes, on every device. */
export function choose(key: string, which: 'here' | 'there') {
  const link = readLink();
  const both = versions.get(key);
  if (link && both) writeLink({ ...link, base: { ...link.base, [key]: which === 'here' ? both.there : both.here } });
  return sync();
}
