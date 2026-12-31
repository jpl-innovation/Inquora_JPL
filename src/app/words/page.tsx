import type { Metadata } from 'next';
import { WordList, type Entry } from '@/components/lesson/word-list';
import { Band } from '@/components/ui/band';
import { meaningOf, type LessonContent, type Word } from '#content/lesson-type';
import { lesson as citation } from '#content/citation-clinic/lesson';
import { lesson as evidence } from '#content/evidence-challenge/lesson';
import { lesson as brief } from '#content/knowledge-brief/lesson';
import { milestones } from '#content/milestones';
import { terms } from '#content/paper';
import { concepts, words as question } from '#content/question-builder/lesson';
import { words as source } from '#content/source-detective/lesson';
import { methods, words as project } from '#content/stage-two/guide';
import { t } from '#words';

export const metadata: Metadata = { title: t.wordList.title, description: t.wordList.lead };

const sentence = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}${/[.!?]$/.test(text) ? '' : '.'}`;

const NOT_WORDS = ['Citation vs. Referencing', 'Summarising vs. Synthesising', 'Key information', 'Brief structure', 'Review']; // ideas of a lesson, but nothing to look up
const both = ({ concepts, words }: LessonContent): Word[] => [...concepts.filter(({ term }) => !NOT_WORDS.includes(term)).map(({ term, vi, said }) => ({ term, vi, meaning: meaningOf(said) })), ...words];

/** The lesson says “Câu hỏi nghiên cứu (Research Question)”; this list goes by the English word. */
const englishFirst = ({ term, meaning }: { term: string; meaning: string }) => {
  const [, own, english] = /^(.+) \((.+)\)$/.exec(term) ?? [];
  return english ? { term: english, vi: own!.toLowerCase(), meaning } : { term, meaning };
};

/** Every word the lessons explain, in the lessons' own words, so that nothing is explained twice in two ways. */
function all(): Entry[] {
  type Known = { term: string; vi?: string; meaning: string };
  const places: [href: string, words: Known[]][] = [
    ...([[...concepts.map(englishFirst), ...question], source, both(evidence), both(citation), both(brief)] as Known[][]).map((words, i) => [`/milestones/${milestones[i]!.slug}/`, words] as [string, Known[]]),
    ['/milestones/research-report/', [...project['research-report'], ...methods.map(({ name, ...rest }) => ({ ...rest, term: name }))]],
    ['/milestones/research-poster/', project['research-poster']],
    ['/simulation/', Object.values(terms)],
  ];
  const found = new Map<string, Entry>();
  for (const [href, words] of places)
    for (const { term, vi, meaning } of words) {
      const known = found.get(term.toLowerCase());
      if (known) known.vi ??= vi;
      else found.set(term.toLowerCase(), { term, vi, meaning: sentence(meaning), href });
    }
  return [...found.values()].sort((a, b) => a.term.localeCompare(b.term, 'en'));
}

export default function Page() {
  return (
    <>
      <Band tone="mint">
        <h1>{t.wordList.title}</h1>
        <p className="band-lead">{t.wordList.lead}</p>
      </Band>
      <div className="page pt-10 pb-20">
        <WordList all={all()} />
      </div>
    </>
  );
}
