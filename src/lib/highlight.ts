import type { Highlight } from './types.ts';

// Splitting by hand, not with Intl.Segmenter: browsers disagree about it, and a highlight has to be found again on another one.
const START = /(?<=[.!?…]["”’)]*\s+)(?=["“‘(]?[\p{Lu}\p{N}])/u;
/** A full stop that belongs to a short form: "et al.", "TS.", or the first letter of a name. */
const SHORT = /(?:^|[\s(“"])(?:al|vs|cf|TS|ThS|PGS|GS|BS|Dr|Mr|Mrs|Ms|Prof|Fig|No|Vol|tr|\p{Lu})\.$/u;

/** The sentences of a paragraph. `nth` tells two that are the same apart, `space` is what follows. Joined, they are the paragraph again. */
export function sentences(text: string): { quote: string; nth: number; space: string }[] {
  const parts: string[] = [];
  for (const part of text.split(START)) {
    if (parts.length && SHORT.test(parts.at(-1)!.trimEnd())) parts[parts.length - 1] += part;
    else parts.push(part);
  }
  const seen = new Map<string, number>();
  return parts.map((part) => {
    const quote = part.trimEnd();
    const nth = seen.get(quote) ?? 0;
    seen.set(quote, nth + 1);
    return { quote, nth, space: part.slice(quote.length) };
  });
}

export const sameSpot = (a: Highlight, b: Highlight) => a.block === b.block && a.lang === b.lang && a.quote === b.quote && a.nth === b.nth;
/** Colours a sentence, or clears it when it was coloured. */
export const flip = (all: Highlight[], one: Highlight) => (all.some((h) => sameSpot(h, one)) ? all.filter((h) => !sameSpot(h, one)) : [...all, one]);
/** False once the text was rewritten and the sentence is gone. */
export const isThere = (texts: Record<string, string>, h: Highlight) => sentences(texts[h.block] ?? '').some(({ quote, nth }) => quote === h.quote && nth === h.nth);
