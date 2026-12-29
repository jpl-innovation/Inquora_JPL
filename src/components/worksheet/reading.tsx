import { opened, type LessonContent } from '@/content/lesson-type';
import { LeadIn } from '@/components/lesson/lead-in';
import type { DraftOf } from '@/components/lesson/use-draft';
import { Readable } from '@/components/ui/readable';
import { TextArea } from '@/components/ui/text-area';
import type { Theory } from '@/components/ui/theory-book';
import { useTips } from '@/components/ui/tips';
import { t } from '#words';
import type { WorkDraft } from '@/lib/types';

/** Changes one written answer, or one choice. */
export const write = ({ draft, update }: DraftOf<WorkDraft>, key: string) => (text: string) => update({ texts: { ...draft.texts, [key]: text } });
export const choose = ({ draft, update }: DraftOf<WorkDraft>, prefix: string) => (id: string, value: string) => update({ picks: { ...draft.picks, [`${prefix}:${id}`]: value } });

/** The whole idea of the lesson on one screen, and a first guess to come back to. */
export function WorkIntro({ lesson, ...props }: DraftOf<WorkDraft> & { lesson: LessonContent }) {
  const { lead, goals, parts, first } = lesson;
  const help = useTips('first', first.tips, true);
  return (
    <>
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <p className="text-xl">{lead}</p>
          <h2 className="mt-8 text-2xl">{t.intro.lead}</h2>
          <ul className="mt-2 list-disc pl-5 marker:text-ink">
            {goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
        <div className="panel cut tone-sky self-start">
          <label htmlFor="first" className="block voice-3 font-head text-3xl leading-tight">
            {first.label}
          </label>
          <p id="first-hint" className="mt-2 text-base">
            {first.hint}
          </p>
          <textarea id="first" {...help.box} className="field mt-3" rows={3} maxLength={300} placeholder={first.placeholder} value={props.draft.texts.first ?? ''} onChange={(e) => write(props, 'first')(e.target.value)} />
          {help.tips}
        </div>
      </div>
      <ul className={`mt-14 grid gap-3 ${parts.length === 2 ? 'md:grid-cols-2' : parts.length === 5 ? 'md:grid-cols-2 lg:grid-cols-6 lg:[&>:nth-child(-n+3)]:col-span-2 lg:[&>:nth-child(n+4)]:col-span-3' : 'md:grid-cols-3'}`}>
        {parts.map(({ term, vi, text, tone }) => (
          <li key={term} className={`panel cut tone-${tone}`}>
            <h2 lang="en" className="voice-3 text-3xl leading-none">
              {term}
            </h2>
            <p className="mt-1">{vi}</p>
            <p className="mt-5 text-lg">{text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The explanation, then each idea once: the term, what it means, and the one thing to remember. */
export function WorkConcepts({ opening, concepts }: Pick<LessonContent, 'opening' | 'concepts'>) {
  const c = t.workConcepts;
  return (
    <>
      <LeadIn {...opening} />
      <p className="max-w-[66ch]">{c.lead}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {concepts.map(({ term, vi, example, note }) => (
          <li key={term} className="tile flex-col gap-0 p-5 sm:p-7">
            <h2 lang="en" className="voice-3 text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-none">
              {term}
            </h2>
            <p className="mt-1 text-base text-soft">{vi}</p>
            <p className="mt-4 text-lg leading-snug font-semibold">
              <span className="mark">{note}</span>
            </p>
            <p className="mt-3 leading-relaxed">
              <Readable at={`${term}:text`} />
            </p>
            {example && (
              <details className="mt-auto pt-2">
                <summary className="link">
                  {c.example}
                  <span className="sr-only">: {term}</span>
                </summary>
                <p>
                  <Readable at={`${term}:example`} />
                </p>
              </details>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export const theoryOf = ({ opening, concepts, words }: LessonContent): Theory => ({
  texts: { ...opened(opening), ...Object.fromEntries(concepts.flatMap(({ term, text, example = '' }) => [[`${term}:text`, text], [`${term}:example`, example]])) },
  words,
  body: <WorkConcepts opening={opening} concepts={concepts} />,
});

/** What the student thought before, beside what they made, then what changes next time. */
export function WorkReflection({ ask, now, ...props }: DraftOf<WorkDraft> & { ask: LessonContent['reflection']; now: string }) {
  const r = t.workReflection;
  const { draft, update } = props;
  const first = draft.texts.first?.trim();
  return (
    <>
      <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="panel cut tone-mint">
          <dt>{r.first}</dt>
          <dd className={first ? 'voice-0 mt-2 font-head text-3xl leading-tight' : ''}>{first || r.noFirst}</dd>
        </div>
        <div className="panel cut tone-yellow">
          <dt>{r.now}</dt>
          <dd className={now ? 'voice-3 mt-2 font-head text-3xl leading-[1.14]' : ''}>{now || r.noNow}</dd>
        </div>
      </dl>
      <div className="mt-10 grid max-w-[46rem] grid-cols-1 gap-7">
        <TextArea id="reflection" {...ask} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
        <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
      </div>
    </>
  );
}
