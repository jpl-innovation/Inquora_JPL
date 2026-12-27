import { t } from '#words';
import type { Choice, Option, Path, StarterTopic } from './types.ts';

export const LEVELS = 4;

/** What a student can pick at one level. Empty after a typed branch: they type the rest too. */
export function optionsAt(topics: StarterTopic[], path: Path, level: number): Option[] {
  if (level === 0) return topics;
  const topic = topics.find((x) => x.id === path[0]?.id);
  if (level === 1) return topic?.areas ?? [];
  const area = topic?.areas.find((x) => x.id === path[1]?.id);
  return (level === 2 ? area?.factors : area?.outcomes) ?? [];
}

export function typed(text: string): Choice {
  const words = { en: text.trim(), vi: text.trim() };
  return { id: null, name: words, phrase: words };
}

/** Puts a choice in the path. Later choices stay when they still fit the new branch. */
export function choose(topics: StarterTopic[], path: Path, level: number, { id, name, phrase }: Choice): Path {
  const next = [...path.slice(0, level), { id, name, phrase }] as unknown as Path;
  for (let i = level + 1; i < path.length; i++) {
    const kept = path[i]!;
    // Results belong to the area, so changing only the factor never drops one.
    const fits = (level === 2 && i === 3) || optionsAt(topics, next, i).some((x) => x.id === kept.id);
    if (!fits) break;
    next.push(kept);
  }
  return next;
}

export const isFull = (path: Path): path is Required<Path> => path.length === LEVELS;

/** "use before bedtime and sleep quality", offered as the specific issue. */
export function issueFrom([, , factor, outcome]: Path): string {
  return factor && outcome ? `${factor.name[t.lang]} ${t.and} ${outcome.name[t.lang]}` : '';
}
