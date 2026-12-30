import { t } from '#words';
import type { Fields } from './types.ts';

// APA 7, for the three kinds of source this lesson teaches.
// shortcut: no editors, chapters, translations or 2024a/2024b, add them when the lesson teaches them

export const refTypes = ['article', 'book', 'web'] as const;
export type RefType = (typeof refTypes)[number];
export type RefField = 'authors' | 'year' | 'title' | 'place' | 'volume' | 'issue' | 'pages' | 'link';
export type Ref = Fields; // `type` and any of the fields above
export type Bit = { text: string; italic?: boolean };

export const fieldsOf: Record<RefType, RefField[]> = {
  article: ['authors', 'year', 'title', 'place', 'volume', 'issue', 'pages', 'link'],
  book: ['authors', 'year', 'title', 'place', 'link'],
  web: ['authors', 'year', 'title', 'place', 'link'],
};
export const typeOf = (ref: Ref): RefType => refTypes.find((type) => type === ref.type) ?? 'article';
const get = (ref: Ref, field: RefField) => (ref[field] ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();

/** The details a reader needs to find the source again. */
export function refGaps(ref: Ref): RefField[] {
  const needed: RefField[] = typeOf(ref) === 'web' ? ['authors', 'year', 'title', 'link'] : ['authors', 'year', 'title', 'place'];
  return needed.filter((field) => !get(ref, field));
}

type Author = { family: string; given: string };
/** One author on each line, family name first: "Nguyễn, Minh An". A line without a comma is the name of an organisation. */
export function authorsOf(ref: Ref): Author[] {
  return (ref.authors ?? '').normalize('NFC').split('\n').flatMap((line) => {
    const [family = '', ...rest] = line.split(',').map((part) => part.replace(/\s+/g, ' ').trim());
    return family ? [{ family, given: rest.join(' ').trim() }] : [];
  });
}
/** "Minh An" becomes "M. A.", "Jean-Paul" becomes "J.-P.", and "J. A." stays. */
const initials = (given: string) =>
  given.split(/[\s.]+/).filter(Boolean).map((name) => name.split('-').filter(Boolean).map((part) => `${[...part][0]!.toLocaleUpperCase('vi')}.`).join('-')).join(' ');
const listed = ({ family, given }: Author) => (given ? `${family}, ${initials(given)}` : family);

function authorList(authors: Author[]): string {
  const names = authors.map(listed);
  if (names.length > 20) return `${names.slice(0, 19).join(', ')}, . . . ${names.at(-1)}`;
  return names.length > 1 ? `${names.slice(0, -1).join(', ')}, & ${names.at(-1)}` : (names[0] ?? '');
}
const stop = (text: string) => (/[.?!…]$/.test(text) ? text : `${text}.`);
/** A bare DOI becomes a link. Anything that is already an address stays as it is. */
function address(link: string): string {
  const doi = link.match(/^(?:doi:\s*|(?:https?:\/\/)?(?:dx\.)?doi\.org\/)?(10\.\d{4,9}\/\S+)$/i);
  return doi ? `https://doi.org/${doi[1]}` : link;
}

/** The line for the reference list, in pieces, because some of them are in italics. */
export function reference(ref: Ref): Bit[] {
  const type = typeOf(ref);
  const authors = authorList(authorsOf(ref));
  const [year, title, place, volume, issue, link] = (['year', 'title', 'place', 'volume', 'issue', 'link'] as const).map((field) => get(ref, field)) as [string, string, string, string, string, string];
  const pages = get(ref, 'pages').replace(/\s*[-–—]\s*/g, '–');
  const bits: Bit[] = [];
  const name: Bit = { text: stop(title || '[title]'), italic: type !== 'article' };
  const date: Bit = { text: `(${year || 'n.d.'}).` };
  bits.push(...(authors ? [{ text: stop(authors) }, date, name] : [name, date])); // without an author the title moves to the front
  if (type === 'article' && place) {
    bits.push({ text: `${place}${volume ? `, ${volume}` : ''}`, italic: true });
    bits.push({ text: `${issue ? `(${issue})` : ''}${pages ? `, ${pages}` : ''}.` });
  } else if (type !== 'article' && place && place !== authors) bits.push({ text: stop(place) });
  if (link) bits.push({ text: address(link) });
  return bits;
}
/** Pieces go one after another with a space, except the issue, which touches the volume. */
export const spaceBefore = (bits: Bit[], i: number) => i > 0 && !(bits[i - 1]!.italic && /^[(,.]/.test(bits[i]!.text) && !/^\((\d{4}|n\.d\.)/.test(bits[i]!.text));
export const plain = (bits: Bit[]) => bits.map((bit, i) => `${spaceBefore(bits, i) ? ' ' : ''}${bit.text}`).join('');

/** The two ways to name the source inside a paragraph. */
export function inText(ref: Ref): { parenthetical: string; narrative: string } {
  const year = get(ref, 'year') || 'n.d.';
  const names = authorsOf(ref).map((author) => author.family);
  if (!names.length) {
    const title = get(ref, 'title') || '[title]';
    return { parenthetical: `(“${title}”, ${year})`, narrative: `“${title}” (${year})` };
  }
  const own = t.lang === 'vi'; // the reference list itself stays as APA writes it
  const who = (and: string) => (names.length > 2 ? `${names[0]} ${own ? 'và cộng sự' : 'et al.'}` : names.join(and));
  return { parenthetical: `(${who(' & ')}, ${year})`, narrative: `${who(own ? ' và ' : ' and ')} (${year})` };
}
export const sortRefs = (refs: Ref[]) => [...refs].sort((a, b) => plain(reference(a)).localeCompare(plain(reference(b)), 'vi'));

/** True when the text names this source and its year, in either form, with "and", "&" or "và". */
export function cites(text: string, ref: Ref): boolean {
  const first = authorsOf(ref)[0]?.family ?? get(ref, 'title');
  const flat = text.normalize('NFC').toLocaleLowerCase('vi');
  const at = flat.indexOf(first.toLocaleLowerCase('vi'));
  return first !== '' && at >= 0 && flat.slice(at).includes((get(ref, 'year') || 'n.d.').toLowerCase());
}
