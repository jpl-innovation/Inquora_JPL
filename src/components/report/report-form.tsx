'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import { TextArea } from '@/components/ui/text-area';
import { contact } from '#content/legal';
import { t } from '#words';
import { newId, send, type Report } from '@/lib/firebase';
import { cameFrom, deviceOf, forgetReport, unsent } from '@/lib/report';

const MOST = 1000; // characters, as in firebase/firestore.rules

/** Who can help at once. INQUORA cannot. */
function Safe() {
  const r = t.report;
  return (
    <section aria-labelledby="safe" className="panel cut tone-yellow swap">
      <h2 id="safe" className="voice-3 text-3xl leading-tight">
        {r.safeTitle}
      </h2>
      <p className="mt-3 max-w-[62ch]">{r.safeText}</p>
      <a href="tel:111" className="btn mt-5 max-sm:w-full">
        {r.call}
      </a>
    </section>
  );
}

function Mail() {
  return (
    <>
      <a href={`mailto:${contact}`} className="link inline wrap-anywhere">
        {contact}
      </a>
      .
    </>
  );
}

/** Tells the team what is wrong, without an account or a name. Everything that is sent can be seen here before it is sent. */
export function ReportForm() {
  const r = t.report;
  const [kind, setKind] = useState(unsent.kind);
  const [message, setMessage] = useState(unsent.message);
  const [attach, setAttach] = useState(true);
  const [state, setState] = useState<'writing' | 'empty' | 'sending' | 'failed' | 'sent'>('writing');
  const [id, setId] = useState(newId); // the same one when it is sent again, so that nothing arrives twice
  const [from] = useState(cameFrom);
  const [device] = useState(() => deviceOf(navigator.userAgent, window.innerWidth, window.innerHeight));
  const thanks = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (state === 'sent') thanks.current?.focus();
  }, [state]);
  useEffect(() => void (state === 'sent' ? forgetReport() : Object.assign(unsent, { kind, message })), [kind, message, state]);
  const technical = kind === 'broken' || kind === 'unclear'; // the other two are about the student, so nothing goes along with them
  const post = from.includes('?post='); // the team cannot act on a post they cannot find, whatever kind of report it is
  const along = [from && (technical || post) && r.onPage(from), technical && device].filter(Boolean).join(', ');

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!kind || state === 'sending') return;
    if (!message.trim()) {
      setState('empty');
      document.getElementById('message')?.focus();
      return;
    }
    setState('sending');
    setState((await send('reports', id, { kind, message: message.trim(), page: attach && (technical || post) ? from : '', device: attach && technical ? device : '', language: t.lang })) ? 'sent' : 'failed');
  }
  function another() {
    setId(newId());
    setKind(null);
    setMessage('');
    setState('writing');
  }

  if (state === 'sent')
    return (
      <div className="grid max-w-[52rem] gap-9">
        <div className="panel cut tone-green swap">
          <h2 ref={thanks} tabIndex={-1} className="section-title">
            {r.sentTitle}
          </h2>
          <p className="mt-4 max-w-[62ch] text-lg">
            {r.sentText}
            <Mail />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={from || '/home/'} transitionTypes={['back']} className="btn max-sm:w-full">
              {from ? r.back : t.shell.home}
            </Link>
            <button type="button" className="link" onClick={another}>
              {r.another}
            </button>
          </div>
        </div>
        {kind === 'unsafe' && <Safe />}
      </div>
    );

  return (
    <form className="grid gap-9 *:max-w-[52rem] first:*:max-w-none" onSubmit={submit} noValidate data-busy={message !== '' || undefined}>
      <fieldset>
        <legend className="voice-3 font-head text-3xl leading-tight">{r.kind}</legend>
        <div className="answers">
          {(Object.keys(r.kinds) as Report['kind'][]).map((one) => (
            <label key={one} className="choice answer big">
              <input type="radio" name="kind" className="sr-only" checked={kind === one} onChange={() => setKind(one)} />
              <span aria-hidden="true" className="answer-box" />
              <span className="voice-3 big-word">{r.kinds[one][0]}</span>
              <span className="big-text">{r.kinds[one][1]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {kind === 'unsafe' && <Safe />}
      {kind && (
        <div className="grid gap-5">
          <div>
            <TextArea
              id="message"
              label={r.message}
              hint={`${r.hints[kind]} ${r.noNames}`}
              rows={6}
              max={MOST}
              value={message}
              onChange={(text) => {
                setMessage(text);
                if (state !== 'sending') setState('writing');
              }}
            />
            {message.length > MOST - 200 && <p className="mt-1 text-base text-soft">{r.left(MOST - message.length)}</p>}
          </div>
          {along && (
            <label className="grid grid-cols-[24px_minmax(0,1fr)] gap-3 py-1">
              <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} />
              <span>
                {r.attach} <span className="block font-semibold wrap-anywhere">{along}</span>
              </span>
            </label>
          )}
          <p className="text-base text-soft">
            {r.where[0]}
            <Link href="/privacy/" className="link inline">
              {r.where[1]}
            </Link>
            .
          </p>
          <div>
            <button type="submit" className="btn max-sm:w-full" aria-disabled={state === 'sending'}>
              {state === 'sending' ? r.sending : r.send}
            </button>
            <p role="alert" className="mt-3 max-w-[62ch] font-semibold empty:hidden">
              {state === 'empty' && r.empty}
              {state === 'failed' && (
                <>
                  {r.failed}
                  <Mail />
                </>
              )}
            </p>
            {state === 'failed' && <CopyButton plain text={[r.kinds[kind].join(': '), message, attach ? along : ''].filter(Boolean).join('\n')} label={r.copy} done={t.citation.copied} failed={t.citation.failed} />}
          </div>
        </div>
      )}
    </form>
  );
}
