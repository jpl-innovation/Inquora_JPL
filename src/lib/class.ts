import { t } from '../i18n/vi.ts';
import { isVague, type Focus } from './question.ts';
import type { Asks, StarterTopic } from './types.ts';

/** What each quarter of the made-up class still asks. null means that part is clear. */
export function classAsks({ path, population, context }: Focus, topics: StarterTopic[]): Asks {
  const [topic, area, factor, outcome] = path;
  const say = t.practiceClass.asks;
  const starter = topics.find((x) => x.id === topic?.id);
  const start: Asks = starter?.asks ?? (topic ? [say.part, say.result, say.who, say.when] : [say.this, say.that, say.who, say.when]);
  const open = (part: 'what' | 'result' | 'who' | 'when', text: string | undefined, ask: string) =>
    !text?.trim() ? ask : isVague(part, text) ? say.vague[part] : null;
  return [
    open('what', factor?.phrase.en, area ? say.factor : start[0]!),
    open('result', outcome?.phrase.en, area ? say.result : start[1]!),
    open('who', population, area ? say.who : start[2]!),
    open('when', context, area ? say.when : start[3]!),
  ];
}

export const readyCount = (asks: Asks) => asks.filter((x) => x === null).length;

/** One line telling the student what to do next, from the first group that is still asking. */
export function nextHint({ path }: Focus, asks: Asks): string {
  const next = t.practiceClass.next;
  if (!path[0]) return next.topic;
  if (!path[1]) return next.area;
  const first = asks.findIndex((x) => x !== null);
  if (first < 0) return '';
  if (Object.values(t.practiceClass.asks.vague).includes(asks[first]!)) return next.vague;
  return [next.factor, next.result, next.who, next.when][first]!;
}

// ---- made-up answers ----

export type Answers = { slope: number; points: [x: number, y: number][] };

/** Forty points around a falling, flat or climbing line, spread out so none hide. Always the same for a seed. */
function answers(slope: number, seed: number): Answers {
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points: [number, number][] = [];
  while (points.length < 40) {
    let best: [number, number] | null = null;
    let far = -1;
    for (let i = 0; i < 9; i++) {
      const x = random();
      const y = 0.5 + slope * (x - 0.5) + (random() + random() - 1) * (slope ? 0.36 : 0.95);
      if (y < 0 || y > 1) continue;
      const gap = Math.min(9, ...points.map((p) => Math.hypot((p[0] - x) * 1.7, p[1] - y)));
      if (gap > far) [far, best] = [gap, [x, y]];
    }
    if (best) points.push(best);
  }
  points.sort((a, b) => a[0] - b[0]);
  // Five per column of seats, top to bottom, so dots cross as little as possible on the way.
  return { slope, points: Array.from({ length: 8 }, (_, c) => points.slice(c * 5, c * 5 + 5).sort((a, b) => b[1] - a[1])).flat() };
}

export const classes: Answers[] = [answers(-0.72, 7), answers(0, 23), answers(0.72, 41)];
