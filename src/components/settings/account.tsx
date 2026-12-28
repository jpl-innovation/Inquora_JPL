'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { t } from '#words';
import { choose, connect, deleteAccount, logIn, logOut, prepare, resume, sync } from '@/lib/account';
import { accountState, LOGIN_OPEN, watchAccount, type AccountState } from '@/lib/account-state';
import { inApp } from '@/lib/report';
import { listSaved, readLink } from '@/lib/storage';
import type { WorkKind } from '@/lib/types';

const time = (at: string) => new Date(at).toLocaleString(t.lang, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' });

/** draft:data-lab:exercise is "Data Lab" */
function nameOf(key: string) {
  const id = key.split(':')[1] ?? '';
  return t.works[id === 'question' ? 'inquiry-profile' : id === 'sources' ? 'source-sheet' : (id as WorkKind)].name;
}

/** What logging in means, before anything of Google is opened. While this is read, the login gets ready. */
function Before({ onLeave, onDone }: { onLeave: () => void; onDone: () => void }) {
  const a = t.account;
  const [agreed, setAgreed] = useState(false);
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
    if (!agreed) return setProblem('age');
    setProblem(null);
    setGoing(true);
    const got = await logIn();
    setGoing(false);
    if (got === 'done') onDone();
    else setProblem(got);
  }
  return (
    <div className="panel cut tone-sky swap mt-5 max-w-[52rem]">
      <h3 ref={title} tabIndex={-1} className="voice-3 text-3xl leading-tight">
        {a.beforeTitle}
      </h3>
      <ul className="mt-3 grid max-w-[66ch] list-disc gap-1 pl-5">
        {a.before.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <Link href="/privacy/" className="link mt-2">
        {a.privacy}
      </Link>
      {app ? (
        <p className="mt-3 max-w-[66ch] font-semibold">{a.inApp(app)}</p>
      ) : (
        <label className="mt-3 grid grid-cols-[24px_minmax(0,1fr)] gap-3 py-1">
          <input type="checkbox" checked={agreed} onChange={(e) => (setAgreed(e.target.checked), setProblem(null))} />
          <span className="max-w-[62ch] font-semibold">{a.age}</span>
        </label>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
        {!app && (
          <button type="button" className="btn max-sm:w-full" aria-disabled={going} onClick={go}>
            {going ? a.waiting : a.go}
          </button>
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

/** Logging in, and what the account holds. For everyone else it says that no account is needed. */
export function Account() {
  const a = t.account;
  const state = useSyncExternalStore(watchAccount, accountState, () => null);
  const [open] = useState(() => LOGIN_OPEN || new URLSearchParams(location.search).get('login') === 'team');
  const [signedIn] = useState(() => readLink()?.signedIn === true);
  const [asking, setAsking] = useState(false);
  const [said, setSaid] = useState('');
  useEffect(() => {
    if (signedIn && !accountState()) void resume(); // this page can be the first one
  }, [signedIn]);
  const out = !state || state.is === 'ended' || state.is === 'closed';

  return (
    <section aria-labelledby="account">
      <h2 id="account" className="section-title">
        {t.settings.accountTitle}
      </h2>
      {out && <p className="mt-3 max-w-[66ch]">{open || state ? a.text : t.settings.accountText}</p>}
      {out && open && !LOGIN_OPEN && <p className="mt-2 max-w-[66ch]">{a.test}</p>}
      <p role="status" className="mt-3 max-w-[66ch] font-semibold empty:hidden">
        {out && (state ? a.is[state.is] : said)}
      </p>
      {out && (open || state?.is === 'ended') && !asking && (
        <button type="button" className="btn mt-5 max-sm:w-full" onClick={() => setAsking(true)}>
          {a.logIn}
        </button>
      )}
      {out && asking && <Before onLeave={() => setAsking(false)} onDone={() => setAsking(false)} />}
      {!out && <LoggedIn state={state} onOut={setSaid} />}
    </section>
  );
}
