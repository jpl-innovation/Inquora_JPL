import type { ReactNode } from 'react';
import { opened, type LessonContent } from '@/content/lesson-type';
import { LeadIn } from '@/components/lesson/lead-in';
import type { DraftOf } from '@/components/lesson/use-draft';
import { Readable } from '@/components/ui/readable';
import { TextArea } from '@/components/ui/text-area';
import type { Theory } from '@/components/ui/theory-book';
import { useTips } from '@/components/ui/tips';
import { t } from '#words';
import { RefLine } from './ref-line';
import type { StepId, WorkDraft } from '@/lib/types';

/** Changes one written answer, or one choice. */
export const write = ({ draft, update }: DraftOf<WorkDraft>, key: string) => (text: string) => update({ texts: { ...draft.texts, [key]: text } });
export const choose = ({ draft, update }: DraftOf<WorkDraft>, prefix: string) => (id: string, value: string) => update({ picks: { ...draft.picks, [`${prefix}:${id}`]: value } });

/** The whole idea of the lesson on one screen, and a first guess to come back to. */
export function WorkIntro({ lesson, ...props }: DraftOf<WorkDraft> & { lesson: LessonContent }) {
  const { lead, goalsTitle = t.intro.lead, goals, parts, first } = lesson;
  const help = useTips('first', first.tips, true);
  return (
    <>
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <p className="text-xl">{lead}</p>
          <h2 className="mt-8 text-2xl">{goalsTitle}</h2>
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
        {parts.map(({ term, vi, text, tone, samples }) => (
          <li key={term} className={`panel cut tone-${tone}`}>
            <h2 lang="en" className="voice-3 text-3xl leading-none">
              {term}
            </h2>
            <p className="mt-1">{vi}</p>
            <p className="mt-5 text-lg">{text}</p>
            {samples && (
              <dl className="mt-3 grid gap-3">
                {samples.map(({ name, text }) => (
                  <div key={name}>
                    <dt className="font-semibold">{name}</dt>
                    <dd className="wrap-anywhere">{typeof text === 'string' ? text : <RefLine item={text} />}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/** The lecture in full, with a key note beside each part, then what the lesson adds to it. */
export function WorkConcepts({ opening, concepts, extra }: Pick<LessonContent, 'opening' | 'concepts'> & { extra?: ReactNode }) {
  const c = t.workConcepts;
  return (
    <>
      <LeadIn {...opening} />
      <section aria-labelledby="key-notes" className="reading-part">
        <h2 id="key-notes" lang="en" className="section-title">
          Knowledge &amp; Key Notes
        </h2>
        <p className="mt-3 max-w-[66ch]">{c.lead}</p>
        <div className="cornell keyed">
          <div aria-hidden="true" className="note keyed-head">
            <p className="said">{c.knowledge}</p>
            <p className="cue">{c.notes}</p>
          </div>
          {concepts.map(({ term, vi, ask, note }) => (
            <div key={term} className="note">
              <div className="said">
                <div>
                  <h3 lang="en" className="voice-3 text-3xl leading-tight">
                    {term}
                  </h3>
                  <p className="text-base text-soft">{vi}</p>
                </div>
                <p>
                  <Readable at={`${term}:text`} />
                </p>
                <p>
                  <Readable at={`${term}:more`} />
                </p>
              </div>
              <div className="cue">
                <div>
                  <p className="font-semibold">{ask}</p>
                  <p className="mt-2 text-lg leading-snug">{note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {extra}
    </>
  );
}

export const theoryOf = ({ opening, concepts, words }: LessonContent, extra?: ReactNode): Theory => ({
  texts: { ...opened(opening), ...Object.fromEntries(concepts.flatMap(({ term, text, more }) => [[`${term}:text`, text], [`${term}:more`, more]])) },
  words,
  body: <WorkConcepts opening={opening} concepts={concepts} extra={extra} />,
});

/** Nothing written yet, and the step where it is written. */
export const NotYet = ({ say, step }: { say: string; step: StepId }) => (
  <>
    {say} <strong className="font-semibold">{t.steps[step]}</strong>.
  </>
);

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
          <dd className={first ? 'voice-0 mt-2 font-head text-3xl leading-tight' : ''}>{first || <NotYet say={r.noFirst} step="intro" />}</dd>
        </div>
        <div className="panel cut tone-yellow">
          <dt>{r.now}</dt>
          <dd className={now ? 'voice-3 mt-2 font-head text-3xl leading-[1.14]' : ''}>{now || <NotYet say={r.noNow} step="simulation" />}</dd>
        </div>
      </dl>
      <div className="mt-10 grid max-w-[46rem] grid-cols-1 gap-7">
        <TextArea id="reflection" {...ask} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
        <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
      </div>
    </>
  );
}
