'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { Account } from './account';
import { CarryWork } from '@/components/research/carry-work';
import { ReportLink } from '@/components/report/report-link';
import { useStart } from '@/components/start/suggestion';
import { Face } from '@/components/ui/face';
import { LanguageSwitch } from '@/components/ui/language-switch';
import { decide, useAnswer } from '@/components/ui/permission';
import { legal } from '#content/legal';
import { t } from '#words';
import { logOut } from '@/lib/account';
import { accountState, watchAccount } from '@/lib/account-state';
import { twoLanguages } from '@/lib/language';
import { askAgain, chosenCover, isAnswered, setCover, type Cover } from '@/lib/start';
import { eraseAll, listSaved, readLink, readMe, writeMe } from '@/lib/storage';
import { chosenLook, setLook, watchTheme, type Look } from '@/lib/theme';
import type { Me, WriteProblem } from '@/lib/types';

function Choices<T extends string>({ name, legend, all, value, onPick, children }: { name: string; legend: string; all: Record<T, string>; value: T | null; onPick: (to: T, from: HTMLElement) => void; children?: (id: T) => ReactNode }) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(all) as T[]).map((id) => (
          <label key={id} className="choice min-h-[48px] grid-flow-col gap-3 px-4">
            <input type="radio" name={name} className="sr-only" checked={value === id} onChange={(e) => onPick(id, e.currentTarget.parentElement!)} />
            {children?.(id)}
            <span className="font-semibold">{all[id]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Settings() {
  const s = t.settings;
  const k = t.keep;
  const kept = useAnswer();
  const [keepProblem, setKeepProblem] = useState<WriteProblem | null>(null);
  const [me, setMe] = useState(readMe);
  const [said, setSaid] = useState('');
  const [erased, setErased] = useState('');
  const [fresh, setFresh] = useState(0); // the file box starts again when everything is gone
  const [cover, setShown] = useState(chosenCover);
  const start = useStart();
  const o = t.opening;
  const look = useSyncExternalStore(watchTheme, chosenLook, (): Look => 'device');
  const account = useSyncExternalStore(watchAccount, accountState, () => null);
  const loggedIn = account !== null && account.is !== 'ended' && account.is !== 'closed';

  function change(part: Partial<Me>) {
    const next = { ...me, ...part };
    setMe(next);
    setSaid(writeMe(next).ok ? s.kept : s.failed);
  }
  async function erase() {
    if (!window.confirm(s.eraseSure(listSaved().records.length))) return;
    if (loggedIn || readLink()?.signedIn) await logOut(false); // or the account would bring it all back
    const { ok } = eraseAll();
    setErased(ok ? s.erased : s.failed);
    if (!ok) return;
    setSaid('');
    setMe(readMe());
    setFresh(fresh + 1);
  }

  return (
    <div className="grid gap-16">
      <section aria-labelledby="me">
        <h2 id="me" className="section-title">
          {s.meTitle}
        </h2>
        <p className="mt-3 max-w-[66ch]">{s.meText}</p>
        <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
          <div className="me-stage panel cut tone-green">
            <Face key={me.hair + me.shirt} hair={me.hair} shirt={me.shirt} />
          </div>
          <div className="grid gap-6">
            <div>
              <label htmlFor="name" className="font-semibold">
                {s.name}
              </label>
              <p id="name-hint" className="text-base text-soft">
                {s.nameHint}
              </p>
              <input id="name" aria-describedby="name-hint" autoComplete="off" maxLength={40} className="field mt-2 max-w-[24rem]" value={me.name} onChange={(e) => change({ name: e.target.value })} />
            </div>
            <Choices name="hair" legend={s.hair} all={s.hairs} value={me.hair} onPick={(hair) => change({ hair })} />
            <Choices name="shirt" legend={s.shirt} all={s.shirts} value={me.shirt} onPick={(shirt) => change({ shirt })}>
              {(id) => <span aria-hidden="true" className="size-6 rounded-sm ring-2 ring-white" style={{ background: `var(--color-${id})` }} />}
            </Choices>
            <p role="status" className="min-h-6 font-semibold">
              {said}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="suggestions">
        <h2 id="suggestions" className="section-title">
          {o.settingsTitle}
        </h2>
        <p className="mt-3 max-w-[66ch]">{o.settingsText}</p>
        {isAnswered(start) ? (
          <dl className="fact-rows max-w-[66ch]">
            {(['level', 'work', 'start'] as const).map((key) => (
              <div key={key}>
                <dt>{o.asks[key].ask}</dt>
                <dd>{(o.asks[key].all as Record<string, string>)[start[key]]}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-2">{o.none}</p>
        )}
        <button type="button" className="btn btn-quiet mt-5 max-sm:w-full" onClick={askAgain}>
          {isAnswered(start) ? o.change : o.offerAction}
        </button>
      </section>

      <section aria-labelledby="look">
        <h2 id="look" className="section-title mb-6">
          {s.lookTitle}
        </h2>
        <div className="grid gap-6">
          <Choices name="look" legend={s.look} all={s.looks} value={look} onPick={setLook} />
          <Choices
            name="cover"
            legend={o.cover}
            all={o.covers}
            value={cover}
            onPick={(to: Cover) => {
              setCover(to);
              setShown(to);
            }}
          />
          {twoLanguages && (
            <div>
              <p className="mb-2 font-semibold">{s.language}</p>
              <LanguageSwitch />
            </div>
          )}
        </div>
      </section>

      <Account />
      <div key={fresh} className="-mt-16">
        <CarryWork onLoaded={() => setMe(readMe())} />
      </div>

      <section aria-labelledby="keep">
        <h2 id="keep" className="section-title">
          {k.title}
        </h2>
        <ul className="mt-3 mb-5 grid max-w-[66ch] list-disc gap-1 pl-5">
          {k.list.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Link href="/privacy/" className="link mb-5">
          {legal.privacy.title}
        </Link>
        {kept === 'blocked' ? <p>{t.trouble.blocked}</p> : <Choices name="keep" legend={k.legend} all={k.choices} value={kept} onPick={(to) => setKeepProblem(decide(to))} />}
        <p role="status" className="mt-3 font-semibold empty:hidden">
          {keepProblem && t.trouble[keepProblem]}
        </p>
      </section>
      <section aria-labelledby="report">
        <h2 id="report" className="section-title">
          {t.report.title}
        </h2>
        <p className="mt-3 mb-5 max-w-[66ch]">{t.report.settingsText}</p>
        <ReportLink className="btn btn-quiet max-sm:w-full" />
      </section>
      <section aria-labelledby="erase">
        <h2 id="erase" className="section-title">
          {s.eraseTitle}
        </h2>
        <p className="mt-3 max-w-[66ch]">
          {s.eraseText} {loggedIn && t.account.erase}
        </p>
        <button type="button" className="btn btn-quiet mt-5 max-sm:w-full" onClick={erase}>
          {s.erase}
        </button>
        <p role="status" className="mt-3 font-semibold empty:hidden">
          {erased}
        </p>
      </section>
      <Link href="/my-research/" transitionTypes={['back']} className="link justify-self-start">
        {s.back}
      </Link>
    </div>
  );
}
