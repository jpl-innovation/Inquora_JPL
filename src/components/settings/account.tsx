'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import { Choices } from '@/components/ui/choices';
import { CopyButton } from '@/components/ui/copy-button';
import { t } from '#words';
import { choose, connect, deleteAccount, logIn, logOut, prepare, resume, sync } from '@/lib/account';
import { accountState, isIn, watchAccount, type AccountState, type Yes } from '@/lib/account-state';
import { inApp } from '@/lib/report';
import { listSaved, readLink } from '@/lib/storage';
import type { WorkKind } from '@/lib/types';

const time = (at: string) => new Date(at).toLocaleString(t.lang, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' });

/** draft:data-lab:exercise is "Data Lab" */
function nameOf(key: string) {
  const id = key.split(':')[1] ?? '';
  return t.works[id === 'question' ? 'inquiry-profile' : id === 'sources' ? 'source-sheet' : (id as WorkKind)].name;
}

/** Google's own button, with the logo and colours of developers.google.com/identity/branding-guidelines. Only how it moves is ours. */
function GoogleButton({ children, ...more }: ComponentProps<'button'>) {
  return (
    <button type="button" {...more} className="btn google max-sm:w-full">
      <svg viewBox="0 0 48 48" width="24" height="24" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      {children}
    </button>
  );
}

/** What logging in means and who says yes to it, before anything of Google is opened. While this is read, the login gets ready. */
function Before({ onLeave, onDone }: { onLeave: () => void; onDone: () => void }) {
  const a = t.account;
  const [who, setWho] = useState<Yes | null>(null);
  const [parentSaid, setParentSaid] = useState(false);
  const [problem, setProblem] = useState<keyof typeof a.problems | null>(null);
  const [going, setGoing] = useState(false);
  const app = inApp(navigator.userAgent);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
    if (!app) void prepare();
  }, [app]);

  async function go() {
    if (going) return;
    if (!who) return setProblem('age');
    if (who === 'parent' && !parentSaid) return setProblem('parent');
    setProblem(null);
    setGoing(true);
    const got = await logIn(who);
    setGoing(false);
    if (got === 'done') onDone();
    else setProblem(got);
  }
  return (
    <div className="panel cut tone-sky swap mt-5 max-w-[52rem]">
      <h3 ref={title} tabIndex={-1} className="voice-3 text-3xl leading-tight">
        {a.beforeTitle}
      </h3>
      <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-[auto_minmax(0,1fr)]">
        {a.before.map(([word, text]) => (
          <div key={word} className="grid gap-1 sm:contents">
            <dt className="font-head voice-3 self-center text-5xl leading-none sm:text-6xl">{word}</dt>
            <dd className="max-w-[54ch] self-center">{text}</dd>
          </div>
        ))}
      </dl>
      <Link href="/privacy/" className="link mt-4">
        {a.privacy}
      </Link>
      {app ? (
        <p className="mt-3 max-w-[66ch] font-semibold">{a.inApp(app)}</p>
      ) : (
        <>
          <p className="mt-3 mb-5 max-w-[66ch]">
            <strong className="font-semibold">{a.shared[0]}</strong> {a.shared[1]}
          </p>
          <Choices name="age" legend={a.who} all={a.ages} value={who} onPick={(to) => (setWho(to), setProblem(null))} />
          {who === 'parent' && (
            <div className="slip cut swap mt-5 max-w-[44rem]">
              <h4 className="font-head voice-3 text-3xl leading-tight">{a.parentTitle}</h4>
              <p className="mt-2">{a.parentText}</p>
              <CopyButton plain text={`${a.parentText} ${a.privacy}: ${new URL('../privacy/', location.href).href}`} label={a.send} done={t.citation.copied} failed={t.citation.failed} />
              <label className="mt-3 grid grid-cols-[24px_minmax(0,1fr)] gap-3 py-1">
                <input type="checkbox" checked={parentSaid} onChange={(e) => (setParentSaid(e.target.checked), setProblem(null))} />
                <span className="font-semibold">{a.parentYes}</span>
              </label>
            </div>
          )}
          <p className="mt-5 max-w-[66ch]">{a.agree}</p>
        </>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
        {!app && (
          <GoogleButton aria-disabled={going} onClick={go}>
            {going ? a.waiting : a.go}
          </GoogleButton>
        )}
        <button type="button" className="link" onClick={onLeave}>
          {a.later}
        </button>
      </div>
      <p role="alert" className="mt-3 font-semibold empty:hidden">
        {problem && a.problems[problem]}
      </p>
    </div>
  );
}

function TwoVersions({ waiting }: { waiting: AccountState['waiting'] }) {
  const a = t.account;
  return (
    <div className="panel cut tone-yellow swap mt-6 max-w-[60rem]">
      <h3 className="voice-3 text-3xl leading-tight">{a.twoTitle}</h3>
      <p className="mt-2 max-w-[66ch]">{a.twoText}</p>
      <ul className="mt-5 grid gap-8">
        {waiting.map(({ key, here, there }) => (
          <li key={key}>
            <h4 lang="en" className="font-body text-lg font-semibold">
              {nameOf(key)}
            </h4>
            {!here && !there && <p>{a.noWords}</p>}
            <div className="mt-2 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {([['here', here, a.here, a.keepHere], ['there', there, a.there, a.keepThere]] as const).map(([which, words, label, action]) => (
                <div key={which} className="flex flex-col items-start gap-3">
                  <div className="flex-1">
                    <p className="font-semibold">{label}</p>
                    {words && <p className="wrap-anywhere">“{words.length > 180 ? `${words.slice(0, 180)}…` : words}”</p>}
                  </div>
                  <button type="button" className="btn btn-quiet max-sm:w-full" onClick={() => void choose(key, which)}>
                    {action}
                  </button>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LoggedIn({ state, onOut }: { state: AccountState; onOut: (said: string) => void }) {
  const a = t.account;
  const [problem, setProblem] = useState<'failed' | 'notSaved' | 'choose' | null>(null);
  const [going, setGoing] = useState(false);
  async function doing(work: () => Promise<typeof problem>, said: string) {
    if (going) return;
    setProblem(null);
    setGoing(true);
    const why = await work();
    setGoing(false);
    setProblem(why);
    if (!why) onOut(said);
  }
  const leave = (erase: boolean) => doing(() => logOut(erase).then((got) => (got === 'done' ? null : got)), a.outDone);

  if (state.is === 'mine?')
    return (
      <div className="panel cut tone-yellow swap mt-5 max-w-[52rem]">
        <h3 className="voice-3 text-3xl leading-tight">{a.mineTitle}</h3>
        <p className="mt-2 font-semibold wrap-anywhere">{a.as(state.email)}</p>
        <p className="mt-2 max-w-[62ch]">{a.mineText(listSaved().records.length)}</p>
        <div className="mt-5 flex flex-wrap gap-4">
          <button type="button" className="btn max-sm:w-full" onClick={() => void connect()}>
            {a.mine}
          </button>
          <button type="button" className="btn btn-quiet max-sm:w-full" onClick={() => void leave(false)}>
            {a.notMine}
          </button>
        </div>
        <p role="alert" className="mt-3 font-semibold empty:hidden">
          {problem && a.problems[problem]}
        </p>
      </div>
    );
  return (
    <>
      <p className="mt-3 font-semibold wrap-anywhere">{state.email && a.as(state.email)}</p>
      <p role="status" className="max-w-[66ch]">
        {!(state.is === 'saved' && state.waiting.length) && a.is[state.is]} {state.at && state.is !== 'saving' && a.at(time(state.at))}
      </p>
      <button type="button" className="link mt-1" onClick={() => void sync()}>
        {a.now}
      </button>
      {state.waiting.length > 0 && <TwoVersions waiting={state.waiting} />}
      <p className="mt-5 max-w-[66ch]">{a.outText}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4" aria-busy={going}>
        <button type="button" className="btn btn-quiet max-sm:w-full" onClick={() => void leave(false)}>
          {a.out}
        </button>
        <button type="button" className="btn btn-quiet max-sm:w-full" onClick={() => void leave(true)}>
          {a.outErase}
        </button>
        <button type="button" className="link" onClick={() => window.confirm(a.removeSure) && void doing(() => deleteAccount().then((ok) => (ok ? null : 'failed')), a.removed)}>
          {a.remove}
        </button>
      </div>
      <p role="alert" className="mt-3 font-semibold empty:hidden">
        {problem && a.problems[problem]}
      </p>
    </>
  );
}

/** Logging in, and what the account holds. */
export function Account() {
  const a = t.account;
  const state = useSyncExternalStore(watchAccount, accountState, () => null);
  const [signedIn] = useState(() => readLink()?.signedIn === true);
  const [asking, setAsking] = useState(false);
  const [said, setSaid] = useState('');
  useEffect(() => {
    if (signedIn && !accountState()) void resume(); // this page can be the first one
  }, [signedIn]);
  const coming = !state && readLink()?.signedIn === true; // logged in, and the account is still being opened
  const out = !coming && !isIn(state);

  return (
    <section aria-labelledby="account">
      <h2 id="account" className="section-title">
        {t.settings.accountTitle}
      </h2>
      {out && <p className="mt-3 max-w-[66ch]">{a.text}</p>}
      <p role="status" className="mt-3 max-w-[66ch] font-semibold empty:hidden">
        {coming ? a.is.saving : out && (state ? a.is[state.is] : said)}
      </p>
      {out && !asking && (
        <div className="mt-5">
          <GoogleButton onClick={() => setAsking(true)}>{a.logIn}</GoogleButton>
        </div>
      )}
      {out && asking && <Before onLeave={() => setAsking(false)} onDone={() => setAsking(false)} />}
      {state && !out && <LoggedIn state={state} onOut={setSaid} />}
    </section>
  );
}
