import type { Lang } from './types.ts';

// Small readers of the student's own words. They point at a place worth another look; they never score.

const words = (text: string) => text.normalize('NFC').toLocaleLowerCase('vi').match(/[\p{L}\p{N}]+/gu) ?? [];

/** Runs of `n` or more words in a row that are also in the original, as the student wrote them. */
export function copiedRuns(original: string, mine: string, n = 5): string[] {
  const from = ` ${words(original).join(' ')} `;
  const own = words(mine);
  const runs: string[] = [];
  for (let i = 0; i + n <= own.length; ) {
    let end = i + n;
    if (!from.includes(` ${own.slice(i, end).join(' ')} `)) { i++; continue; }
    while (end < own.length && from.includes(` ${own.slice(i, end + 1).join(' ')} `)) end++;
    runs.push(own.slice(i, end).join(' '));
    i = end;
  }
  return runs;
}

const CAUSE = ['làm cho', 'khiến', 'dẫn đến', 'dẫn tới', 'gây ra', 'giúp', 'làm tăng', 'làm giảm', 'nhờ', 'cause', 'causes', 'lead to', 'leads to', 'improves', 'makes', 'helps', 'increases', 'reduces'];
// "This does not show that one causes the other" is a careful sentence, not a claim about a cause.
const DENIED = / (not|cannot|whether|\S+n t|(không|chưa) (hề |thể |cho )?(biết|thấy|có nghĩa|chứng minh|kết luận|nói|phải|chắc)) | (không|chưa)( hề| thể)? $/;
/** The first word that says one thing makes another happen, which a pattern in the data cannot show. */
export function causeWord(text: string): string | null {
  const parts = text.split(/[.!?;,\n]+|(?<!\p{L})(?:but|nhưng)(?!\p{L})/iu).map((part) => ` ${words(part).join(' ')} `);
  return CAUSE.find((word) => parts.some((part) => part.includes(` ${word} `) && !DENIED.test(part.slice(0, part.indexOf(` ${word} `) + 1)))) ?? null;
}

/** True when the words are clearly not in the language of the page: a student may write in one and read in the other. */
export function inOtherLanguage(text: string, lang: Lang): boolean {
  const all = text.normalize('NFC').split(/\s+/).filter((word) => /\p{L}/u.test(word));
  const marked = all.filter((word) => /[À-ỹ]/u.test(word)).length / (all.length || 1);
  return all.length >= 5 && (lang === 'vi' ? marked < 0.1 : marked > 0.3);
}

/** True when most sentences begin with a source: a list of summaries, not a synthesis. */
export function sourceBySource(text: string, names: string[]): boolean {
  const starts = text.split(/[.!?\n]+/).map((s) => words(s).join(' ')).filter(Boolean);
  const heads = ['nguồn', 'bài báo', 'bài viết', 'theo', 'báo cáo', 'cuốn sách', 'source', 'the source', 'the article', 'the report', 'the book', 'according to', ...names.map((name) => words(name).join(' '))];
  const led = starts.filter((s) => heads.some((head) => s.startsWith(`${head} `) || s === head));
  return led.length >= 2 && led.length / starts.length > 0.6;
}
