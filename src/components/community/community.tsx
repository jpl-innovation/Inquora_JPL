'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react';
import { Agora } from '@/components/art/cover-art';
import { recordUrl } from '@/components/lesson/save-box';
import { SelfCheck } from '@/components/lesson/self-check';
import { Band } from '@/components/ui/band';
import { NextLesson } from '@/components/lesson/stage-progress';
import { BigWords } from '@/components/ui/big-words';
import { SaveProblem } from '@/components/ui/save-problem';
import { StillAsking } from '@/components/ui/still-asking';
import { TextArea } from '@/components/ui/text-area';
import { useLeaving } from '@/components/ui/use-leaving';
import { communities } from '#content/communities';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import { rubricFor, titleOf } from '@/lib/record';
import { inLink, pack, readBack, readWork, toShare, unpack, type SharedFeedback, type SharedWork } from '@/lib/share';
import { listSaved, readFeedback, readLink, readMe, readSaved, writeFeedback } from '@/lib/storage';
import type { Score, WriteProblem } from '@/lib/types';
import { FeedbackCard } from './feedback-card';
import { Compose, Explore, Feed, Members, OnePost, Person, Queue } from './forum';
import { LinkBox } from './link-box';

const watch = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};
const link = async (what: 'r' | 'f', data: unknown) => `${location.origin}${location.pathname}#${what}=${await pack(data)}`;

/** Asking for a reading, giving one, and getting it back. All three live on this page, told apart by the link. */
export function Community() {
  const hash = useSyncExternalStore(watch, () => location.hash, () => '');
  const found = inLink(hash);
  return found ? <Arrived key={hash} {...found} /> : <Desk />;
}

function Title({ title, lead, children, tone = 'coral' }: { title: string; lead?: string; children?: ReactNode; tone?: 'coral' | 'mint' }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <Band tone={tone}>
      <h1 ref={heading} tabIndex={-1}>
        {title}
      </h1>
      {lead && <p className="band-lead">{lead}</p>}
      {children}
    </Band>
  );
}
const Back = () => (
  <a href="#" className="link band-link mt-4">
    {t.peer.back}
  </a>
);

function Arrived({ what, code }: { what: 'r' | 'f'; code: string }) {
  const p = t.peer;
  const [got, setGot] = useState<SharedWork | SharedFeedback | null | undefined>(undefined);
  useEffect(() => {
    let here = true;
    void unpack(code).then((data) => here && setGot(what === 'r' ? readWork(data) : readBack(data)));
    return () => {
      here = false;
    };
  }, [what, code]);
  if (got === undefined) return <p className="page min-h-[60svh] py-10">{p.checking}</p>;
  if (got === null)
    return (
      <Title title={p.badTitle} lead={p.bad} tone="mint">
        <Back />
      </Title>
    );
  return 'rows' in got ? <Review work={got} /> : <Received {...got} />;
}

/** A friend's work, the rubric of its lesson, and two questions. */
function Review({ work }: { work: SharedWork }) {
  const p = t.peer;
  const [scores, setScores] = useState<Partial<Record<string, Score>>>({});
  const [good, setGood] = useState('');
  const [ask, setAsk] = useState('');
  const [from, setFrom] = useState(() => readMe().name);
  const [made, setMade] = useState('');
  const [said, setSaid] = useState('');
  const unsent = !made && Boolean(good.trim() || ask.trim());
  useLeaving(unsent, p.leave); // not kept in the browser: it is about the work of somebody else, maybe on a shared phone
  const change = (set: (text: string) => void) => (text: string) => {
    set(text);
    setMade('');
  };
  async function make() {
    if (!good.trim() || !ask.trim()) {
      setSaid(p.need);
      return goToPart(good.trim() ? 'ask' : 'good');
    }
    try {
      setMade(await link('f', { id: work.id, title: work.title, feedback: { from: from.trim(), at: new Date().toISOString(), scores, good: good.trim(), ask: ask.trim() } }));
      setSaid('');
    } catch {
      setSaid(p.oldBack); // no CompressionStream here
    }
  }
  return (
    <>
      <Title title={p.reviewTitle} lead={p.reviewLead(t.works[work.kind].name)} />
      <div className="page pt-10 pb-20" data-busy={unsent || undefined}>
        <article aria-label={p.work} className="page-sheet">
          <h2 className="font-body text-base font-normal text-soft">{p.work}</h2>
          <p className="voice-3 mt-1 font-head text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] leading-[1.16] wrap-anywhere">{work.title}</p>
          <dl className="mt-6 grid gap-5">
            {work.rows.map(({ label, text }, i) => (
              <div key={i} className="grid gap-x-8 md:grid-cols-[13rem_minmax(0,1fr)]">
                <dt className="font-semibold">{label}</dt>
                <dd className="whitespace-pre-line wrap-anywhere">{text}</dd>
              </div>
            ))}
          </dl>
        </article>
        <div className="mt-14">
          <SelfCheck rubric={rubricFor(work.kind)} scores={scores} onChange={(next) => (setScores(next), setMade(''))} />
          <p className="mt-4 text-base text-soft">{p.noScore}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2">
          <TextArea id="good" {...p.good} rows={4} value={good} onChange={change(setGood)} />
          <TextArea id="ask" {...p.ask} rows={4} value={ask} onChange={change(setAsk)} />
          <div className="max-w-[24rem]">
            <label htmlFor="from" className="block font-semibold">
              {p.from.label}
            </label>
            <p id="from-hint" className="text-base text-soft">
              {p.from.hint}
            </p>
            <input id="from" aria-describedby="from-hint" autoComplete="off" maxLength={40} className="field mt-2" value={from} onChange={(e) => change(setFrom)(e.target.value)} />
          </div>
        </div>
        <button type="button" className="btn mt-8 max-sm:w-full" onClick={make}>
          {p.makeBack}
        </button>
        <div role="status">
          {said && <p className="mt-3">{said}</p>}
          {made && <LinkBox link={made} label={p.backLink} />}
        </div>
      </div>
    </>
  );
}

/** Feedback that came home. It is kept with the work it is about. */
function Received({ id, title, feedback }: SharedFeedback) {
  const p = t.peer;
  const [record] = useState(() => readSaved(id));
  const work = record.ok ? record.value : null;
  const [kept, setKept] = useState(() => work !== null && readFeedback(id).some((x) => x.at === feedback.at && x.good === feedback.good));
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  function keep() {
    const result = writeFeedback(id, [feedback, ...readFeedback(id)]);
    setProblem(result.ok ? null : result.why);
    setKept(result.ok);
  }
  return (
    <>
      <Title title={p.gotTitle} lead={p.gotLead(feedback.from, title)} />
      <div className="page max-w-[56rem] pt-10 pb-20">
        <FeedbackCard kind={work?.kind} feedback={feedback} />
        {!work && <p className="mt-6 max-w-[60ch] text-lg">{p.notHere}</p>}
        {work && (
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            {kept ? (
              <Link href={recordUrl(id)} className="btn max-sm:w-full">
                {p.see}
              </Link>
            ) : (
              <button type="button" className="btn max-sm:w-full" onClick={keep}>
                {p.keep}
              </button>
            )}
            <p role="status">{kept && <span className="mark sweep">{p.kept}</span>}</p>
          </div>
        )}
        <SaveProblem why={problem} onRetry={keep} />
        <Back />
      </div>
    </>
  );
}

/** The one page of Community. ?in, ?post, ?who and ?new say what is open; ?work asks a friend to read a saved piece. */
function Desk() {
  const c = t.community;
  const p = t.peer;
  const f = t.forum;
  const asked = useSearchParams();
  const [one, post, who, fresh] = [asked.get('in') ?? undefined, asked.get('post'), asked.get('who'), asked.get('new')];
  const all = (
    <Link href="/community/" className="link band-link mt-4">
      {f.all}
    </Link>
  );
  const small = (title: string, body: ReactNode, key: string) => (
    <div key={key}>
      <Title title={title}>{all}</Title>
      <div className="page pt-10 pb-20">
        <Members>{body}</Members>
      </div>
    </div>
  );
  if (post) return small(f.kinds.posts, <OnePost id={post} />, post);
  if (who) return small(who === 'me' ? f.mine : f.profile, <Person uid={who} />, who);
  if (fresh !== null) return small(f.write, <Compose start={fresh} />, 'new');
  const here = communities.find(({ id }) => id === one);
  const posts = (
    <section key={one} aria-labelledby="posts" className="mb-16">
      <h2 id="posts" className="section-title mb-6">
        {f.latest}
      </h2>
      <Members>
        <p className="mb-7 flex flex-wrap items-center gap-x-7 gap-y-2">
          <Link href={`/community/?new=${here?.id ?? ''}`} className="btn">
            {f.write}
          </Link>
          <Link href="/community/?who=me" className="link">
            {f.mine}
          </Link>
        </p>
        <Feed where={{ status: 'approved', ...(here && { community: here.id }) }} />
      </Members>
    </section>
  );
  if (here)
    return (
      <div key={here.id}>
        <Title title={`i/${here.id}`} lead={`${here.name}. ${here.text}`}>
          {all}
        </Title>
        <div className="page pt-12 pb-20">
          {posts}
          <Explore now={here.id} />
        </div>
      </div>
    );
  const friend = (
    <section aria-labelledby="friend" className="mb-16">
      <h2 id="friend" className="section-title">
        {f.friend}
      </h2>
      <p className="mt-3 max-w-[66ch] text-lg">{f.friendText}</p>
      <div className="mt-8 grid grid-cols-1 items-start gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <AskFor />
        <Give />
      </div>
      <h3 className="voice-3 mt-14 text-4xl leading-tight">{p.how}</h3>
      <BigWords steps all={p.howText} className="mt-8 text-lg" />
      <p className="mt-8 max-w-[70ch]">{p.privacy}</p>
    </section>
  );
  const wanted = asked.has('work');
  return (
    <>
      <Band tone="coral" art={<Agora />}>
        <h1 lang="en">{c.title}</h1>
        <p className="band-lead">{c.lead}</p>
      </Band>
      <div className="page pt-12 pb-20">
        {wanted && friend}
        {readLink()?.signedIn && <Queue />}
        <div className="mb-16">
          <Explore />
        </div>
        {posts}
        {!wanted && friend}
      </div>
    </>
  );
}

function AskFor() {
  const p = t.peer;
  const wanted = useSearchParams().get('work');
  const [{ records }] = useState(listSaved);
  const [id, setId] = useState(() => (records.some((r) => r.id === wanted) ? wanted : null));
  const [made, setMade] = useState('');
  const [old, setOld] = useState(false);
  const record = records.find((r) => r.id === id);
  async function make() {
    try {
      setMade(await link('r', toShare(record!)));
    } catch {
      setOld(true); // no CompressionStream here
    }
  }
  return (
    <section aria-labelledby="ask-title">
      <h3 id="ask-title" className="voice-3 text-4xl leading-tight">
        {p.askTitle}
      </h3>
      {records.length === 0 ? (
        <>
          <p className="mt-3 flex gap-3">
            <StillAsking />
            {p.askNone}
          </p>
          <NextLesson className="mt-5" />
        </>
      ) : (
        <>
          <fieldset className="mt-4">
            <legend className="font-semibold">{p.askPick}</legend>
            <div className="mt-3 grid max-h-[27rem] gap-3 overflow-y-auto p-1">
              {records.map((r) => {
                const title = titleOf(r);
                return (
                  <label key={r.id} className="tile">
                    <input type="radio" name="work" checked={id === r.id} onChange={() => (setId(r.id), setMade(''))} />
                    <span className="min-w-0">
                      <span lang="en" className="block text-base">
                        {t.works[r.kind].name}
                      </span>
                      <span lang={title.lang} className="line-clamp-3 font-semibold wrap-anywhere">
                        {title.text}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {record && (
            <>
              <details className="mt-4">
                <summary className="link">{p.willShow}</summary>
                <dl className="page-sheet mt-2 grid max-h-96 gap-4 overflow-y-auto" tabIndex={0} aria-label={p.willShow}>
                  {toShare(record).rows.map(({ label, text }, i) => (
                    <div key={i}>
                      <dt className="font-semibold">{label}</dt>
                      <dd className="whitespace-pre-line wrap-anywhere">{text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <button type="button" className="btn mt-4 max-sm:w-full" onClick={make}>
                {p.make}
              </button>
            </>
          )}
          <div role="status">
            {made && <LinkBox link={made} label={p.link} />}
            {old && <p className="mt-3">{p.old}</p>}
          </div>
        </>
      )}
    </section>
  );
}

function Give() {
  const p = t.peer;
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  function open(event: FormEvent) {
    event.preventDefault();
    const found = inLink(text);
    setBad(!found);
    if (found) location.hash = `${found.what}=${found.code}`;
  }
  return (
    <section aria-labelledby="give-title" className="panel cut tone-sky">
      <h3 id="give-title" className="voice-3 text-4xl leading-tight">
        {p.giveTitle}
      </h3>
      <form onSubmit={open} className="mt-4">
        <label htmlFor="paste" className="block font-semibold">
          {p.paste.label}
        </label>
        <p id="paste-hint" className="text-base">
          {p.paste.hint}
        </p>
        <input id="paste" aria-describedby="paste-hint" autoComplete="off" className="field mt-2" value={text} onChange={(e) => (setText(e.target.value), setBad(false))} />
        <p role="alert" className="mt-2 empty:hidden">
          {bad ? p.bad : ''}
        </p>
        <button type="submit" className="btn mt-4 w-full">
          {p.openLink}
        </button>
      </form>
    </section>
  );
}
