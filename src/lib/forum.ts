import { asMe } from './account.ts';
import { HOST, newId, PLACE } from './firebase.ts';
import type { Hair, Lang, Shirt } from './types.ts';

// What members write for each other. Who may see and do what is decided by firebase/firestore.rules, not here.

/** The same as isForumOpen() in the rules; a test compares them. While it is false, only the team can use Community. */
export const OPEN = false;
/** The same as isText() in the rules: a link, an address or a phone number. */
export const CONTACT = /https?:|www[.]|[a-z0-9_-]+[.](com|vn|net|org|me|gg)([^a-z]|$)|[^ ]@[^ ]|([0-9][ .-]?){9}/i;
export const LINKS = { linkedin: /^(https:\/\/www[.]linkedin[.]com\/in\/[A-Za-z0-9_%-]{3,100})?$/, facebook: /^(https:\/\/www[.]facebook[.]com\/[A-Za-z0-9.]{5,60})?$/ };

type Any = { id: string; version: string; uid: string; name: string; status: 'pending' | 'approved'; at: string };
export type Post = Any & { community: string; title: string; text: string; language: Lang };
export type Comment = Any & { post: string; text: string; language: Lang };
export type Profile = Any & { about: string; linkedin: string; facebook: string; hair: Hair; shirt: Shirt };
type Kinds = { posts: Post; comments: Comment; profiles: Profile };
export type Kind = keyof Kinds;
/** closed: the rules say no. */
export type Trouble = 'closed' | 'offline';
export type Got<T> = { ok: true; value: T } | { ok: false; why: Trouble };

type Doc = { name: string; updateTime: string; fields: Record<string, { stringValue?: string; timestampValue?: string }> };
const open = <T>({ name, updateTime, fields }: Doc) =>
  ({ ...Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.stringValue ?? value.timestampValue ?? ''])), id: name.split('/').at(-1)!, version: updateTime }) as T;

async function request<T>(path: string, init: RequestInit, read: (answer: Response) => Promise<T>): Promise<Got<T>> {
  try {
    const answer = await asMe(`${HOST}${PLACE}${path}`, init);
    if (answer.ok) return { ok: true, value: await read(answer) };
    return { ok: false, why: answer.status === 403 ? 'closed' : 'offline' };
  } catch {
    return { ok: false, why: 'offline' };
  }
}
const nothing = async () => null;
const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) });

export const PAGE = 20;
/** Newest first, because of how newest() names them. `after` is the last one of the page before. */
export const list = <K extends Kind>(kind: K, where: Record<string, string>, after?: string, limit = PAGE) =>
  request<Kinds[K][]>(':runQuery', post({
    structuredQuery: {
      from: [{ collectionId: kind }],
      where: { compositeFilter: { op: 'AND', filters: Object.entries(where).map(([fieldPath, stringValue]) => ({ fieldFilter: { field: { fieldPath }, op: 'EQUAL', value: { stringValue } } })) } },
      orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }],
      ...(after && { startAt: { values: [{ referenceValue: `${PLACE}/${kind}/${after}` }], before: false } }),
      limit,
    },
  }), async (answer) => ((await answer.json()) as { document?: Doc }[]).flatMap(({ document }) => (document ? [open<Kinds[K]>(document)] : [])));
export const get = <K extends Kind>(kind: K, id: string) => request(`/${kind}/${id}`, {}, async (answer) => open<Kinds[K]>((await answer.json()) as Doc));

/** Names that sort the newest first, so that the database needs no index of its own. */
const newest = () => (0xffffffffffff - Date.now()).toString(16).padStart(12, '0') + newId().slice(12);

/** Sends something new. It waits for the team. */
export const add = (kind: Kind, fields: Record<string, string>, id = newest()) =>
  request(':commit', post({
    writes: [{
      update: { name: `${PLACE}/${kind}/${id}`, fields: Object.fromEntries(Object.entries({ ...fields, status: 'pending' }).map(([key, stringValue]) => [key, { stringValue }])) },
      updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }],
      ...(kind !== 'profiles' && { currentDocument: { exists: false } }),
    }],
  }), nothing);
/** Only the version that was read: somebody may have changed it since. */
export const approve = (kind: Kind, { id, version }: Any) =>
  request(':commit', post({ writes: [{ update: { name: `${PLACE}/${kind}/${id}`, fields: { status: { stringValue: 'approved' } } }, updateMask: { fieldPaths: ['status'] }, currentDocument: { updateTime: version } }] }), nothing);
export const remove = (kind: Kind, id: string) => request(`/${kind}/${id}`, { method: 'DELETE' }, nothing);

/** Everything one person wrote here, before their account goes. shortcut: 300 of each kind, ask for more pages when somebody writes that much. */
export async function removeAll(uid: string): Promise<boolean> {
  for (const kind of ['posts', 'comments', 'profiles'] as const) {
    const mine = await list(kind, { uid }, undefined, 300);
    if (!mine.ok && mine.why === 'closed') continue; // the rules know nothing of Community, so nothing is there
    if (!mine.ok) return false;
    const gone = await Promise.all(mine.value.map(({ id }) => remove(kind, id)));
    if (gone.some(({ ok }) => !ok)) return false;
  }
  return true;
}
