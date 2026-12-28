'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Cover } from '@/components/art/cover';
import { Peek } from '@/components/ui/logo';
import { decide, useAnswer } from '@/components/ui/permission';
import { looks } from '@/components/ui/shelf';
import { StillAsking } from '@/components/ui/still-asking';
import { milestones, stageTwo } from '#content/milestones';
import { t } from '#words';
import { newId, send } from '@/lib/firebase';
import { answer, type Answer } from '@/lib/keep';
import { isAnswered, missionFor, suggest } from '@/lib/start';
import { readLink, readMe, readStart, writeMe, writeStart } from '@/lib/storage';
import type { Start, WriteProblem } from '@/lib/types';

export type QuestionsProps = { onStep: () => void; onSkip: () => void; onEnd: () => void; onGo: () => void };
const ASKS = ['level', 'work', 'start'] as const;
const NAME = ASKS.length;
const STEPS = NAME + 1;

/** The label of the notebook: three questions, a name if the student likes, and the lesson to begin with. */
export function Questions({ onStep, onSkip, onEnd, onGo }: QuestionsProps) {
  const o = t.opening;
  const kept = useAnswer();
  const atHome = usePathname().replace(/\/$/, '') === '/home';
  const [step, setStep] = useState(0);
  const [said, setSaid] = useState<Start>(() => readStart() ?? {});
  const [picked, setPicked] = useState('');
  const [name, setName] = useState(() => readMe().name);
  const [share, setShare] = useState(false);
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.closest('.opening-cover')?.scrollTo(0, 0); // the last question may have been longer than the screen
  }, [step]);

  function go(to: number) {
    setPicked('');
    setStep(to);
    onStep();
  }
  function pick(id: string) {
    if (picked) return; // a second press on the way to the next question
    setPicked(id);
    setSaid({ ...said, [ASKS[step]!]: id });
    window.setTimeout(() => go(step + 1), 280); // long enough to see the choice wake up
  }
  function finish(to?: Answer) {
    let wrong = to ? decide(to) : null;
    if (to && !wrong && answer() !== to) return; // they pressed Cancel: nothing has changed
    const me = readMe();
    for (const got of [writeStart(said), ...(name.trim() === me.name ? [] : [writeMe({ ...me, name: name.trim() })])]) if (!got.ok) wrong ??= got.why;
    setProblem(wrong);
    if (share && isAnswered(said)) void send('answers', newId(), { ...said, language: t.lang });
    go(STEPS);
  }

  const heading = (words: string) => (
    <h2 ref={title} id="opening-title" tabIndex={-1} className="opening-ask">
      {step < STEPS && <span className="sr-only">{o.at(step + 1, STEPS)}. </span>}
      {words}
    </h2>
  );

  if (step === STEPS) {
    const { lesson, practiseFirst } = suggest(said)!;
    const { slug, title: named, skill } = [...milestones, ...stageTwo].find((m) => m.slug === lesson)!;
    const ways = [
      { href: `/milestones/${slug}/`, words: o.learn },
      { href: `/simulation/${missionFor[slug]}/`, words: o.practise },
    ];
    if (practiseFirst) ways.reverse();
    return (
      <div className="opening-step opening-end">
        <div className="opening-book landed" aria-hidden="true">
          <Cover {...looks[slug]!}>
            <span lang="en" className="voice-3 plate-title">
              {named}
            </span>
            <span className="plate-line">{t.startHere}</span>
          </Cover>
        </div>
        {heading(o.result(name.trim()))}
        <div className="min-w-0">
          <p>
            <span lang="en" className="font-semibold">
              {named}.
            </span>{' '}
            {skill}
          </p>
          <p className="mt-2">{o.why[said.start!]}</p>
          <p role="alert" className="mt-2 font-semibold empty:hidden">
            {problem && t.trouble[problem]}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            {ways.map(({ href, words }, i) => (
              <Link key={href} href={href} transitionTypes={['cover']} className={`btn max-sm:w-full ${i ? 'btn-quiet' : ''}`} onClick={onGo}>
                {i === 0 && <Peek />}
                {words}
              </Link>
            ))}
            {atHome ? (
              <button type="button" className="link" onClick={onEnd}>
                {o.all}
              </button>
            ) : (
              <Link href="/home/" transitionTypes={['cover']} className="link" onClick={onGo}>
                {o.all}
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const key = ASKS[step];
  return (
    <>
      <div className="opening-top">
        <p>{o.title}</p>
        <button type="button" className="link" onClick={onSkip}>
          {o.skip}
        </button>
      </div>
      <div key={step} className="opening-step">
        {key ? (
          <>
            {heading(o.asks[key].ask)}
            <p className="mt-2 text-soft">{o.asks[key].hint}</p>
            <ul className={`opening-picks ${key}`}>
              {Object.entries(o.asks[key].all).map(([id, words]) => {
                const on = picked ? picked === id : said[key] === id;
                return (
                  <li key={id}>
                    <button type="button" className="choice pick" data-on={on || undefined} aria-pressed={on} onClick={() => pick(id)}>
                      <StillAsking done={on} />
                      {words}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault(); // Enter in the box saves only where that was already allowed
              if (kept !== null) finish();
            }}
          >
            {heading(o.name)}
            <p id="opening-hint" className="mt-2 text-soft">
              {o.nameHint}
            </p>
            <input aria-label={o.nameLabel} aria-describedby="opening-hint" autoComplete="off" maxLength={40} className="field mt-4 max-w-[24rem]" value={name} onChange={(e) => setName(e.target.value)} />
            <label className="opening-share">
              <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} />
              <span>{o.share}</span>
            </label>
            <Link href="/privacy/" target="_blank" prefetch={false} className="link">
              {t.account.privacy}
            </Link>
            {kept === null ? (
              <>
                <p className="mt-5 font-semibold">{o.keep}</p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:flex">
                  <button type="button" className="btn max-sm:px-3" onClick={() => finish('yes')}>
                    {o.yes}
                  </button>
                  <button type="button" className="btn btn-quiet max-sm:px-3" onClick={() => finish('no')}>
                    {o.no}
                  </button>
                </div>
              </>
            ) : (
              <button type="submit" className="btn mt-6 max-sm:w-full">
                {o.done}
              </button>
            )}
          </form>
        )}
      </div>
      <div className="opening-foot">
        {step > 0 ? (
          <button type="button" className="link" onClick={() => go(step - 1)}>
            {o.back}
          </button>
        ) : readLink()?.signedIn ? (
          <span />
        ) : (
          <Link href="/settings/#account" transitionTypes={['cover']} className="link" onClick={onGo}>
            {t.account.enter}
          </Link>
        )}
        <div className="flex gap-2" aria-hidden="true">
          {Array.from({ length: STEPS }, (_, i) => (
            <StillAsking key={i} done={i < step} />
          ))}
        </div>
      </div>
    </>
  );
}
