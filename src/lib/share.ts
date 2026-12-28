import { toFeedback, isWorkKind } from './storage.ts';
import type { Feedback, SavedOutput } from './types.ts';
import type { Row } from './profile.ts';
import { shownRows, titleOf } from './record.ts';

// A piece of work, and what a friend writes about it, travel inside the link itself, after the #, which browsers do not
// send to any server. INQUORA has none. Whatever comes in from a link is checked and cut to size before it is shown.

export type SharedWork = { id: string; kind: SavedOutput['kind']; title: string; rows: Row[] };
export type SharedFeedback = { id: string; title: string; feedback: Feedback };
const MOST = 400_000; // characters a link may unpack to: a long report is about 40,000

const toCode = (bytes: Uint8Array) => {
  let text = '';
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
};

export async function pack(data: unknown): Promise<string> {
  const zipped = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return toCode(new Uint8Array(await new Response(zipped).arrayBuffer()));
}

/** What was packed, or null when the code is broken, cut off or far too big. */
export async function unpack(code: string, most = MOST): Promise<unknown> {
  try {
    const bytes = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).pipeThrough(new TextDecoderStream()).getReader();
    let text = '';
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      text += part.value;
      if (text.length > most) {
        void reader.cancel();
        return null;
      }
    }
    return JSON.parse(text);
  } catch {
    return null;
  }
}

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const short = (x: unknown, most: number) => (typeof x === 'string' ? x.slice(0, most) : '');

export const toShare = (record: SavedOutput): SharedWork => ({ id: record.id, kind: record.kind, title: titleOf(record).text, rows: shownRows(record) });

export function readWork(data: unknown): SharedWork | null {
  if (!isObject(data) || !Array.isArray(data.rows)) return null;
  const { kind } = data;
  const id = short(data.id, 80);
  const title = short(data.title, 600);
  if (!id || !title || !(isWorkKind(kind) || kind === 'inquiry-profile' || kind === 'source-sheet')) return null;
  const rows = data.rows.slice(0, 80).flatMap((row) => (isObject(row) && short(row.text, 20_000).trim() ? [{ label: short(row.label, 200), text: short(row.text, 20_000) }] : []));
  return { id, kind, title, rows };
}

export function readBack(data: unknown): SharedFeedback | null {
  const feedback = isObject(data) && toFeedback(data.feedback);
  if (!isObject(data) || !feedback || !short(data.id, 80)) return null;
  return {
    id: short(data.id, 80), title: short(data.title, 600),
    feedback: { ...feedback, from: feedback.from.slice(0, 60), good: feedback.good.slice(0, 4000), ask: feedback.ask.slice(0, 4000) },
  };
}

/** `#r=…` asks for a reading, `#f=…` brings feedback home. Also finds either inside a pasted message. */
export function inLink(text: string): { what: 'r' | 'f'; code: string } | null {
  const found = text.match(/#([rf])=([\w-]{8,})/);
  return found ? { what: found[1] as 'r' | 'f', code: found[2]! } : null;
}
