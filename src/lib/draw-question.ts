import type { Piece } from './question.ts';

// Width and weight for each level: wide and thin when vague, narrow and bold when specific.
const VOICE = [[100, 300], [92, 440], [83, 600], [75, 760]] as const;
export type Level = 0 | 1 | 2 | 3;
export const levelOf = (ready: number): Level => ([0, 1, 2, 2, 3] as const)[ready]!;

type Part = { text: string; vague: boolean; from: number };

function toWords(pieces: Piece[]): Part[][] {
  const words: Part[][] = [[]];
  pieces.forEach(({ text, vague = false }, from) =>
    text.split(' ').forEach((part, i) => {
      if (i) words.push([]);
      if (part) words.at(-1)!.push({ text: part, vague, from });
    }),
  );
  return words.filter((w) => w.length);
}

/** Puts words into an element, joining neighbours from the same piece so an underline runs on between them. */
function fill(box: HTMLElement, words: Part[][]) {
  let last: { from: number; node: HTMLElement } | null = null;
  words.forEach((word, w) =>
    word.forEach((part, p) => {
      const space = w && !p ? ' ' : '';
      if (last?.from === part.from) return void (last.node.textContent += space + part.text);
      if (space) box.append(space);
      const node = document.createElement(part.vague ? 'u' : 'span');
      node.textContent = part.text;
      box.append(node);
      last = { from: part.from, node };
    }),
  );
}

/** Sets the question as large as its box allows, line by line. Its lines squeeze in from the width before (styles/class.css).
 *  Never move the font's own width and weight: every frame draws all the letters again, which stops the page for up to half a second. */
export function drawQuestion(el: HTMLElement, pieces: Piece[], level: Level, animate = true) {
  const box = el.parentElement!;
  const before = el.dataset.level === undefined ? null : VOICE[Number(el.dataset.level) as Level];
  const [stretch, weight] = VOICE[level];
  const changed = el.dataset.level !== String(level);
  const moves = animate && changed && before !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  el.classList.remove('done', 'long');
  el.classList.toggle('still', !moves);
  Object.assign(el.style, { fontStretch: `${stretch}%`, fontWeight: String(weight) });
  if (before) el.style.setProperty('--was', String(before[0] / stretch));

  const words = toWords(pieces);
  el.replaceChildren(
    ...words.flatMap((word) => {
      const i = document.createElement('i');
      i.style.fontStyle = 'normal';
      i.textContent = word.map((p) => p.text).join('');
      return [i, ' '];
    }),
  );
  const height = parseFloat(getComputedStyle(box).minHeight);
  const fits = (size: number) => {
    el.style.fontSize = `${size}px`;
    return el.offsetHeight <= height && el.scrollWidth <= box.clientWidth;
  };
  let low = 20;
  if (fits(low)) {
    for (let high = 150, i = 0; i < 8; i++) {
      const middle = (low + high) / 2;
      if (fits(middle)) low = middle;
      else high = middle;
    }
    el.style.fontSize = `${low.toFixed(1)}px`;
    const lines: Part[][][] = [];
    let top = -Infinity;
    [...el.children].forEach((child, i) => {
      const y = (child as HTMLElement).offsetTop;
      if (Math.abs(y - top) > 6) lines.push([]);
      top = y;
      lines.at(-1)!.push(words[i]!);
    });
    el.replaceChildren(
      ...lines.flatMap((line, i) => {
        const span = document.createElement('span');
        span.className = 'ln';
        span.style.setProperty('--i', String(i));
        fill(span, line);
        return [span, ' '];
      }),
    );
  } else {
    // Very long typed text: let it wrap normally and let the box grow.
    el.classList.add('long');
    el.replaceChildren();
    fill(el, words);
  }

  void el.offsetWidth; // the marker starts from nothing
  el.classList.toggle('done', level === 3);
  el.dataset.level = String(level);
}
