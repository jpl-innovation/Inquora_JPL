import { causeWords, vagueAnswers, vagueInQuestion } from '../content/question-builder/vague-words.ts';
import type { Lang, Path, StarterTopic } from './types.ts';

export type Piece = { text: string; vague?: boolean };
export type Focus = { path: Path; population: string; context: string };

const tidy = (text: string) => text.trim().replace(/\s+/g, ' ').toLowerCase();
export const isVague = (part: keyof typeof vagueAnswers, text: string) => vagueAnswers[part].includes(tidy(text));

export const plain = (pieces: Piece[]) => pieces.map((p) => p.text).join('');

/** Splits "Is {social media} {bad}?" into pieces, with the words in braces marked vague. */
export function marked(text: string): Piece[] {
  return text
    .split(/(\{[^}]*\})/)
    .filter(Boolean)
    .map((part) => (part.startsWith('{') ? { text: part.slice(1, -1), vague: true } : { text: part }));
}

const BLANK = { en: 'How is {this} related to {that}?', vi: '{Điều này} liên quan thế nào đến {điều kia}?' };
// A place or time reads badly without a small word in front of it.
const LEAD = {
  en: /^(in|at|on|during|before|after|when|while|from|near|within|between|under|by|for)\s/i,
  vi: /^(ở|tại|trong|vào|khi|trước|sau|mỗi|giữa|từ|trên|dưới|gần|lúc|suốt)\s/i,
};
const upperFirst = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The question so far, with the parts that are still vague marked. */
export function ask({ path, population, context }: Focus, lang: Lang, topics: StarterTopic[]): Piece[] {
  const [topic, area, factor, outcome] = path;
  if (!topic) return marked(BLANK[lang]);
  if (!area) {
    const starter = topics.find((x) => x.id === topic.id);
    if (starter) return marked(starter.opening[lang]);
    const name: Piece = { text: topic.phrase[lang], vague: true };
    return lang === 'en'
      ? [{ text: 'What is ' }, { text: 'interesting', vague: true }, { text: ' about ' }, name, { text: '?' }]
      : [{ ...name, text: upperFirst(name.text) }, { text: ' có gì ' }, { text: 'đáng chú ý', vague: true }, { text: '?' }];
  }
  const what: Piece = factor
    ? { text: factor.phrase[lang], vague: isVague('what', factor.phrase[lang]) }
    : { text: topic.phrase[lang], vague: true };
  const result: Piece = outcome
    ? { text: outcome.phrase[lang], vague: isVague('result', outcome.phrase[lang]) }
    : { text: area.phrase[lang], vague: true };
  const pieces: Piece[] =
    lang === 'en'
      ? [{ text: 'How is ' }, what, { text: ' related to ' }, result]
      : [{ ...what, text: upperFirst(what.text) }, { text: ' liên quan thế nào đến ' }, result];
  const who = population.trim();
  const when = context.trim();
  if (who) pieces.push({ text: lang === 'en' ? ' among ' : ' của ' }, { text: who, vague: isVague('who', who) });
  if (when) {
    const lead = LEAD[lang].test(when) || isVague('when', when) ? ' ' : lang === 'en' ? ' in ' : ' trong ';
    pieces.push({ text: lead }, { text: when, vague: isVague('when', when) });
  }
  return [...pieces, { text: '?' }];
}

export type Hint = { id: 'no-mark' | 'yes-no' } | { id: 'vague' | 'cause'; word: string };

// \b does not understand Vietnamese letters, so look for a letter on either side instead.
const firstOf = (words: string[], text: string) =>
  words.find((w) => new RegExp(`(?<!\\p{L})${w}(?!\\p{L}| nghiệp)`, 'iu').test(text));

/** Simple notes on a finished question. They point at words; they do not judge the idea. */
export function hints(question: string): Hint[] {
  const text = question.trim();
  if (!text) return [];
  const found: Hint[] = [];
  const vague = firstOf(vagueInQuestion, text);
  const cause = firstOf(causeWords, text);
  if (vague) found.push({ id: 'vague', word: vague });
  if (/^(is|are|do|does|did|can|could|should|will|would|has|have|was|were)\s/i.test(text) || /\scó\s.*\skhông\s*\??$/i.test(` ${text}`))
    found.push({ id: 'yes-no' });
  if (cause) found.push({ id: 'cause', word: cause });
  if (!text.endsWith('?')) found.push({ id: 'no-mark' });
  return found;
}
