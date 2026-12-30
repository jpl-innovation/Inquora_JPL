// Tries what a stranger could try on the real database, and says which rules hold. Run it after every change of the rules:
//   node firebase/check-rules.mjs            only what must be refused, so nothing is left behind
//   node firebase/check-rules.mjs --write    also one real report and one real set of answers. Delete those two in the console.
import { create, firebase, newId } from '../src/lib/firebase.ts';

const read = `https://firestore.googleapis.com/v1/projects/${firebase.projectId}/databases/(default)/documents`;
const report = { kind: 'idea', message: 'Test of the rules. Delete me.', page: '/lessons/', device: 'Chrome, Windows, 1280 x 720', language: 'vi' };
const answers = { level: 'new', work: 'learn', start: 'question', language: 'vi' };
const noLanguage = Object.fromEntries(Object.entries(report).filter(([key]) => key !== 'language'));
const at = { timestampValue: '2020-01-01T00:00:00Z' };

const refused = {
  'a kind that does not exist': [`reports/${newId()}`, { ...report, kind: 'spam' }],
  'an empty message': [`reports/${newId()}`, { ...report, message: ' \n ' }],
  'a message that is too long': [`reports/${newId()}`, { ...report, message: 'a'.repeat(1001) }],
  'a field that is missing': [`reports/${newId()}`, noLanguage],
  'a field too many': [`reports/${newId()}`, { ...report, email: 'x' }],
  'a page that is an address': [`reports/${newId()}`, { ...report, page: 'https://example.com/' }],
  'code in the device': [`reports/${newId()}`, { ...report, device: '<script>' }],
  'a number as the message': [`reports/${newId()}`, { ...report, message: { integerValue: '5' } }],
  'a language that does not exist': [`reports/${newId()}`, { ...report, language: 'fr' }],
  'a name of its own': ['reports/hello', report],
  'answers with free text': [`answers/${newId()}`, { ...answers, work: 'my name is' }],
  'answers with a field too many': [`answers/${newId()}`, { ...answers, name: 'x' }],
  'work of a person who is not logged in': ['people/someone', { work: 'x' }],
  'a place in the team': ['team/someone@example.com', {}],
  'a post of somebody who is not logged in': [`posts/${newId()}`, { uid: 'x', community: 'physics', title: 'a', text: 'a', name: 'a', status: 'pending', language: 'vi' }],
  'a reply of somebody who is not logged in': [`comments/${newId()}`, { uid: 'x', post: newId(), text: 'a', name: 'a', status: 'pending', language: 'vi' }],
  'a profile of somebody who is not logged in': ['profiles/x', { uid: 'x', name: 'a', about: '', linkedin: '', facebook: '', hair: 'an', shirt: 'sky', status: 'pending' }],
  'a ban by a stranger': ['banned/x', {}],
  'any other collection': [`other/${newId()}`, report],
  'a report inside a report': [`reports/${newId()}/more/${newId()}`, report],
};
const looks = {
  'list of reports': `${read}/reports?key=${firebase.apiKey}`,
  'one report': `${read}/reports/${newId()}?key=${firebase.apiKey}`,
  'list of answers': `${read}/answers?key=${firebase.apiKey}`,
  'list of the team': `${read}/team?key=${firebase.apiKey}`,
  'list of posts': `${read}/posts?key=${firebase.apiKey}`,
  'list of replies': `${read}/comments?key=${firebase.apiKey}`,
  'list of profiles': `${read}/profiles?key=${firebase.apiKey}`,
  'one person': `${read}/people/someone?key=${firebase.apiKey}`,
  'names of the collections': `${read}:listCollectionIds?key=${firebase.apiKey}`,
};

let bad = 0;
const say = (good, text) => (good || bad++, console.log(good ? 'ok  ' : 'BAD ', text));
await Promise.all([
  ...Object.entries(refused).map(async ([name, [path, fields]]) => { const { status } = await create(path, fields); say(status === 403, `refused: ${name} (${status})`); }),
  ...Object.entries(looks).map(async ([name, url]) => { const { status } = await fetch(url, name.startsWith('names') ? { method: 'POST' } : undefined); say(status === 403 || status === 401, `cannot read: ${name} (${status})`); }),
]);
// the time comes from the database, not from the sender
{
  const id = newId();
  const { status } = await fetch(`${read}/answers?documentId=${id}&key=${firebase.apiKey}`, { method: 'POST', body: JSON.stringify({ fields: { ...Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, { stringValue: v }])), at } }) });
  say(status === 403, `refused: a time made up by the sender (${status})`);
}
if (process.argv.includes('--write')) {
  const id = newId();
  say((await create(`reports/${id}`, report)).ok, `accepted: a report. Delete reports/${id}`);
  console.log('     the same report again:', (await create(`reports/${id}`, report)).status);
  console.log('     another one in its place:', (await create(`reports/${id}`, { ...report, message: 'changed' })).status);
  const gone = await fetch(`${read}/reports/${id}?key=${firebase.apiKey}`, { method: 'DELETE' });
  say(gone.status === 403, `refused: deleting it again (${gone.status})`);
  const bare = newId();
  say((await create(`reports/${bare}`, { ...report, page: '', device: '' })).ok, `accepted: a report without page and device. Delete reports/${bare}`);
  const other = newId();
  say((await create(`answers/${other}`, answers)).ok, `accepted: answers. Delete answers/${other}`);
}
console.log(bad ? `${bad} rules do not hold.` : 'Every rule holds.');
process.exitCode = bad ? 1 : 0;
