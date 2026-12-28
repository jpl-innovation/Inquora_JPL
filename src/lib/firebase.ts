import type { Lang, Start } from './types.ts';

// INQUORA's own database, kept by Google Firebase in Singapore. This key only names the project and is public by design:
// what protects the data is firebase/firestore.rules. A private key ("service account") never belongs in this repository.
export const firebase = {
  apiKey: 'AIzaSyAMVUDpX80XYq81EctastHbv9Srqk51lTo',
  authDomain: 'inquora-d3747.firebaseapp.com',
  projectId: 'inquora-d3747',
  appId: '1:186009068520:web:05b5d146f5baafd68e7a5d',
};
export const PLACE = `projects/${firebase.projectId}/databases/(default)/documents`;
export const HOST = 'https://firestore.googleapis.com/v1/';

export type Report = { kind: 'broken' | 'unclear' | 'unsafe' | 'idea'; message: string; page: string; device: string; language: Lang };
export type Answers = Required<Start> & { language: Lang };

export const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

/** One new document, with the time the database puts on it. The answer of the database, or a throw without a connection. */
export const create = (path: string, fields: Record<string, unknown>) =>
  fetch(`${HOST}${PLACE}:commit?key=${firebase.apiKey}`, {
    method: 'POST',
    headers: { 'content-type': 'text/plain' }, // no extra question from the browser before it is sent
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(15_000),
    body: JSON.stringify({
      writes: [{
        update: { name: `${PLACE}/${path}`, fields: Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, typeof value === 'string' ? { stringValue: value } : value])) },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: { exists: false },
      }],
    }),
  });

/** Sends what the student chose to send. The website can never read it back: only the team can, in the Firebase console. */
export async function send(to: 'reports', id: string, what: Report): Promise<boolean>;
export async function send(to: 'answers', id: string, what: Answers): Promise<boolean>;
export async function send(to: 'reports' | 'answers', id: string, what: Report | Answers): Promise<boolean> {
  try {
    const { ok, status } = await create(`${to}/${id}`, what);
    return ok || status === 409; // 409: the same one arrived the first time, only its answer got lost
  } catch {
    return false;
  }
}
