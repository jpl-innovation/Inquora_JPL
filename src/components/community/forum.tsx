'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ReportLink } from '@/components/report/report-link';
import { Face } from '@/components/ui/face';
import { StillAsking } from '@/components/ui/still-asking';
import { TextArea } from '@/components/ui/text-area';
import { useLeaving } from '@/components/ui/use-leaving';
import { communities } from '#content/communities';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import { add, approve, CONTACT, get, LINKS, list, OPEN, PAGE, remove, type Comment, type Got, type Kind, type Post, type Profile, type Trouble } from '@/lib/forum';
import { readLink, readMe } from '@/lib/storage';

const f = t.forum;
const day = (at: string) => new Date(at).toLocaleDateString(t.lang, { day: 'numeric', month: 'numeric', year: 'numeric' });
const isKnown = (id: string) => communities.some((c) => c.id === id);
const me = () => (readLink()?.signedIn ? readLink()!.uid : null);

/** Asks once for each key, and again when `again` is called. */
function useAsked<T>(key: string, ask: () => Promise<Got<T>>) {
  const [got, setGot] = useState<{ key: string; now: Got<T> } | null>(null);
  const [turn, setTurn] = useState(0);
  const full = `${key} ${turn}`;
  useEffect(() => {
    let here = true;
    void ask().then((now) => here && setGot({ key: full, now }));
    return () => {
      here = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the key says when the question changes
  }, [full]);
  return { got: got?.key === full ? got.now : null, again: useCallback(() => setTurn((n) => n + 1), []) };
}

const Closed = () => <p className="max-w-[60ch] text-lg">{f.waitingForUs}</p>;
function Said({ why, again }: { why: Trouble; again: () => void }) {
  if (why === 'closed') return <Closed />;
  return (
    <p role="alert" className="flex flex-wrap items-center gap-x-5">
      {f.offline}
      <button type="button" className="link" onClick={again}>
        {f.again}
      </button>
    </p>
  );
}
/** Before Community opens: the database says whether this is somebody of the team. */
function Team({ children }: { children: ReactNode }) {
  const { got, again } = useAsked('team', () => list('posts', { status: 'approved' }, undefined, 1));
  if (!got) return <p role="status">{f.loading}</p>;
  return got.ok ? children : <Said why={got.why} again={again} />;
}
/** What is behind the login. Until Community opens, nobody is sent to log in for something they would not find. */
export function Members({ children }: { children: ReactNode }) {
  if (me()) return OPEN ? children : <Team>{children}</Team>;
  if (!OPEN) return <Closed />;
  return (
    <p className="flex flex-wrap items-center gap-x-5 text-lg">
      {f.logIn}
      <Link href="/settings/#account" className="btn">
        {f.logInAction}
      </Link>
    </p>
  );
}

const Tag = ({ id }: { id: string }) => (
  <Link href={`/community/?in=${id}`} lang="en" className="link">
    i/{id}
  </Link>
);
const By = ({ uid, name, at }: Pick<Post, 'uid' | 'name' | 'at'>) => (
  <Link href={`/community/?who=${uid}`} className="link wrap-anywhere">
    {f.by(name, day(at))}
  </Link>
);
const Pending = () => (
  <span className="flex items-center gap-2">
    <StillAsking />
    {f.pending}
  </span>
);

export function Explore({ now }: { now?: string | undefined }) {
  return (
    <section aria-labelledby="explore">
      <h2 id="explore" lang="en" className="section-title">
        {f.explore}
      </h2>
      <p className="mt-3 text-lg">{f.exploreText}</p>
      <ul className="communities">
        {communities.map(({ id, name, text }) => (
          <li key={id} data-now={id === now || undefined}>
            <h3 className="voice-3 text-3xl leading-none">
              <Link href={`/community/?in=${id}`} className="flex min-h-11 items-center" aria-current={id === now ? 'page' : undefined}>
                <span className="tool-all" aria-hidden="true" />
                <span lang="en">i/{id}</span>
              </Link>
            </h3>
            <p className="mt-1 font-semibold">{name}</p>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Card({ post }: { post: Post }) {
  return (
    <li className="post">
      <p className="flex flex-wrap items-center gap-x-5 text-base">
        <Tag id={post.community} />
        <By {...post} />
        {post.status === 'pending' && <Pending />}
      </p>
      <h3 lang={post.language} className="voice-3 text-3xl leading-[1.12] wrap-anywhere">
        <Link href={`/community/?post=${post.id}`} className="hover:underline">
          {post.title}
        </Link>
      </h3>
      <p lang={post.language} className="mt-2 line-clamp-3 max-w-[70ch] whitespace-pre-line wrap-anywhere">
        {post.text}
      </p>
    </li>
  );
}

/** Newest first, one page after another. */
export function Feed({ where }: { where: Record<string, string> }) {
  const { got, again } = useAsked(`feed ${JSON.stringify(where)}`, () => list('posts', where));
  const [more, setMore] = useState<Post[]>([]);
  const [end, setEnd] = useState(false);
  const [trouble, setTrouble] = useState(false);
  if (!got) return <p role="status">{f.loading}</p>;
  if (!got.ok) return <Said why={got.why} again={again} />;
  const all = [...got.value, ...more];
  if (!all.length) return <p className="text-lg">{f.none}</p>;
  async function older() {
    const next = await list('posts', where, all.at(-1)!.id);
    setTrouble(!next.ok);
    if (!next.ok) return;
    setMore([...more, ...next.value]);
    setEnd(next.value.length < PAGE);
  }
  return (
    <>
      <ul className="grid gap-4">
        {all.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </ul>
      {got.value.length === PAGE && !end && (
        <button type="button" className="btn btn-quiet mt-5 max-sm:w-full" onClick={older}>
          {f.more}
        </button>
      )}
      <p role="alert">{trouble && f.offline}</p>
    </>
  );
}

type Boxes = Record<string, string>;
/** The first thing that is wrong with what was written, and the box it is in. */
function wrongIn(boxes: Boxes): { id: string; words: string } | null {
  for (const [id, text] of Object.entries(boxes)) {
    if (!text.trim()) return { id, words: f.missing[id as 'title'] ?? f.missing.text };
    if (CONTACT.test(text)) return { id, words: f.missing.contact };
  }
  return null;
}
function NameBox({ value, onChange }: { value: string; onChange: (text: string) => void }) {
  return (
    <div className="max-w-[24rem]">
      <label htmlFor="name" className="block font-semibold">
        {f.name.label}
      </label>
      <p id="name-hint" className="text-base text-soft">
        {f.name.hint}
      </p>
      <input id="name" aria-describedby="name-hint" autoComplete="off" maxLength={40} className="field mt-2" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** A new post. The community is chosen first. */
export function Compose({ start }: { start: string }) {
  const [boxes, setBoxes] = useState(() => ({ community: isKnown(start) ? start : '', title: '', text: '', name: readMe().name }));
  const [said, setSaid] = useState('');
  const [state, setState] = useState<'writing' | 'sending' | 'sent'>('writing');
  const unsent = state !== 'sent' && Boolean(boxes.title.trim() || boxes.text.trim());
  useLeaving(unsent, f.leave);
  const set = (id: keyof typeof boxes) => (text: string) => (setBoxes({ ...boxes, [id]: text }), setSaid(''));
  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    const wrong = wrongIn(boxes);
    if (wrong) return setSaid(wrong.words), goToPart(wrong.id);
    setState('sending');
    const got = await add('posts', { uid: me()!, community: boxes.community, title: boxes.title.trim(), text: boxes.text.trim(), name: boxes.name.trim(), language: t.lang });
    setState(got.ok ? 'sent' : 'writing');
    setSaid(got.ok ? '' : got.why === 'closed' ? f.failed : f.offline);
  }
  if (state === 'sent')
    return (
      <div role="status">
        <p className="text-xl">
          <span className="mark sweep">{f.sent}</span>
        </p>
        <Link href={`/community/?in=${boxes.community}`} className="btn mt-6">
          i/{boxes.community}
        </Link>
      </div>
    );
  return (
    <form onSubmit={send} noValidate data-busy={unsent || undefined} className="grid max-w-[46rem] gap-7">
      <div>
        <label htmlFor="community" lang="en" className="block font-semibold">
          {f.select.label}
        </label>
        <p id="community-hint" className="text-base text-soft">
          {f.select.hint}
        </p>
        <select id="community" aria-describedby="community-hint" className="field mt-2" value={boxes.community} onChange={(e) => set('community')(e.target.value)}>
          <option value="">{f.select.none}</option>
          {communities.map(({ id, name }) => (
            <option key={id} value={id}>
              i/{id}: {name}
            </option>
          ))}
        </select>
      </div>
      <TextArea id="title" {...f.title} rows={2} max={120} value={boxes.title} onChange={set('title')} />
      <TextArea id="text" {...f.text} rows={8} max={3000} value={boxes.text} onChange={set('text')} />
      <NameBox value={boxes.name} onChange={set('name')} />
      <p>{f.rules}</p>
      <div>
        <button type="submit" className="btn max-sm:w-full" aria-disabled={state === 'sending'}>
          {f.send}
        </button>
        <p role="alert" className="mt-3 font-semibold">
          {said}
        </p>
      </div>
    </form>
  );
}

/** Whether this is somebody of the team: the database shows only them what waits. */
const useTeam = () => useAsked('is team', () => list('posts', { status: 'pending' }, undefined, 1)).got?.ok ?? false;

/** Delete, for who wrote it and for the team. shortcut: the replies under a deleted post stay in the database, delete them too when that gets untidy. */
function Remove({ kind, id, onGone }: { kind: Kind; id: string; onGone: () => void }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button
        type="button"
        className="link"
        onClick={async () => {
          if (!window.confirm(f.removeSure)) return;
          const { ok } = await remove(kind, id);
          setFailed(!ok);
          if (ok) onGone();
        }}
      >
        {f.remove}
      </button>
      <span role="alert">{failed && f.failed}</span>
    </>
  );
}

export function OnePost({ id }: { id: string }) {
  const { got, again } = useAsked(`post ${id}`, () => get('posts', id));
  const team = useTeam();
  const [gone, setGone] = useState(false);
  if (gone) return <p className="text-lg">{f.gone}</p>;
  if (!got) return <p role="status">{f.loading}</p>;
  if (!got.ok) return got.why === 'closed' ? <p className="text-lg">{f.gone}</p> : <Said why={got.why} again={again} />;
  const post = got.value;
  return (
    <>
      <article aria-labelledby="post-title" className="page-sheet max-w-[56rem]">
        <p className="flex flex-wrap items-center gap-x-5 text-base">
          <Tag id={post.community} />
          <By {...post} />
          {post.status === 'pending' && <Pending />}
        </p>
        <h2 id="post-title" lang={post.language} className="section-title mt-1 wrap-anywhere">
          {post.title}
        </h2>
        <p lang={post.language} className="mt-4 max-w-[68ch] text-lg whitespace-pre-line wrap-anywhere">
          {post.text}
        </p>
        <p className="mt-6 flex flex-wrap gap-x-7">
          <ReportLink label={f.report} />
          {(team || post.uid === me()) && <Remove kind="posts" id={id} onGone={() => setGone(true)} />}
        </p>
      </article>
      {post.status === 'approved' && <Replies post={id} team={team} />}
    </>
  );
}

const MOST = 100; // shortcut: the newest hundred replies, add pages when a post gets more
function Replies({ post, team }: { post: string; team: boolean }) {
  const { got, again } = useAsked(`replies ${post}`, () => list('comments', { post, status: 'approved' }, undefined, MOST));
  const [boxes, setBoxes] = useState(() => ({ text: '', name: readMe().name }));
  const [said, setSaid] = useState('');
  const [sending, setSending] = useState(false);
  const [fresh, setFresh] = useState(0); // the box starts again after sending
  useLeaving(Boolean(boxes.text.trim()), f.leave);
  async function send(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const wrong = wrongIn(boxes);
    if (wrong) return setSaid(wrong.words), goToPart(wrong.id);
    setSending(true);
    const sent = await add('comments', { uid: me()!, post, text: boxes.text.trim(), name: boxes.name.trim(), language: t.lang });
    setSending(false);
    setSaid(sent.ok ? f.sent : sent.why === 'closed' ? f.failed : f.offline);
    if (!sent.ok) return;
    setBoxes({ ...boxes, text: '' });
    setFresh(fresh + 1);
  }
  const all: Comment[] = got?.ok ? got.value.toReversed() : [];
  return (
    <section aria-labelledby="replies" className="mt-12 max-w-[56rem]">
      <h2 id="replies" className="section-title">
        {got?.ok ? f.comments(all.length) : f.loading}
      </h2>
      {got && !got.ok && <Said why={got.why} again={again} />}
      <ul className="mt-5 grid gap-4 empty:hidden">
        {all.map((reply) => (
          <li key={reply.id} className="post">
            <p className="flex flex-wrap gap-x-5 text-base">
              <By {...reply} />
              {(team || reply.uid === me()) && <Remove kind="comments" id={reply.id} onGone={again} />}
            </p>
            <p lang={reply.language} className="whitespace-pre-line wrap-anywhere">
              {reply.text}
            </p>
          </li>
        ))}
      </ul>
      <form onSubmit={send} noValidate data-busy={Boolean(boxes.text.trim()) || undefined} className="mt-8 grid max-w-[46rem] gap-6">
        <TextArea key={fresh} id="text" {...f.reply} rows={5} max={1500} value={boxes.text} onChange={(text) => (setBoxes({ ...boxes, text }), setSaid(''))} />
        <NameBox value={boxes.name} onChange={(name) => setBoxes({ ...boxes, name })} />
        <p>{f.rules}</p>
        <div>
          <button type="submit" className="btn max-sm:w-full" aria-disabled={sending}>
            {f.sendReply}
          </button>
          <p role="status" className="mt-3 font-semibold">
            {said}
          </p>
        </div>
      </form>
    </section>
  );
}

const sites = ['linkedin', 'facebook'] as const;
function ProfileCard({ profile }: { profile: Profile }) {
  const links = sites.filter((site) => profile[site] && LINKS[site].test(profile[site]));
  return (
    <div className="page-sheet flex max-w-[56rem] flex-wrap items-start gap-6">
      <Face hair={profile.hair} shirt={profile.shirt} />
      <div className="min-w-0 flex-1 basis-64">
        <h2 className="section-title wrap-anywhere">{profile.name}</h2>
        {profile.status === 'pending' && <Pending />}
        {profile.about && <p className="mt-3 max-w-[60ch] text-lg whitespace-pre-line wrap-anywhere">{profile.about}</p>}
        {links.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-x-7">
            {links.map((site) => (
              <a key={site} href={profile[site]} target="_blank" rel="noopener noreferrer nofollow ugc" className="link">
                {f.opens(f[site].label)}
              </a>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

/** One person: what they say about themself and what they posted. On your own, you can change it. */
export function Person({ uid }: { uid: string }) {
  const who = uid === 'me' ? me()! : uid;
  const own = who === me();
  const { got, again } = useAsked(`person ${who}`, () => list('profiles', { uid: who, ...(!own && { status: 'approved' }) }));
  if (!got) return <p role="status">{f.loading}</p>;
  if (!got.ok) return <Said why={got.why} again={again} />;
  const profile = got.value[0];
  return (
    <>
      {profile ? <ProfileCard profile={profile} /> : !own && <p className="text-lg">{f.noProfile}</p>}
      {own && <ProfileForm key={profile?.version} profile={profile} onSent={again} />}
      <section aria-labelledby="their-posts" className="mt-14">
        <h2 id="their-posts" className="section-title mb-5">
          {f.posts}
        </h2>
        <Feed where={{ uid: who, ...(!own && { status: 'approved' }) }} />
      </section>
    </>
  );
}

function ProfileForm({ profile, onSent }: { profile: Profile | undefined; onSent: () => void }) {
  const adult = readLink()?.agreed.startsWith('self') ?? false;
  const [boxes, setBoxes] = useState(() => ({ name: profile?.name ?? readMe().name, about: profile?.about ?? '', linkedin: profile?.linkedin ?? '', facebook: profile?.facebook ?? '' }));
  const [said, setSaid] = useState('');
  const set = (id: keyof typeof boxes) => (text: string) => (setBoxes({ ...boxes, [id]: text }), setSaid(''));
  async function send(event: FormEvent) {
    event.preventDefault();
    const { about, name } = boxes;
    const links = Object.fromEntries(sites.map((site) => [site, adult ? boxes[site].trim().replace(/[?#].*$/, '').replace(/\/$/, '') : ''])) as Record<(typeof sites)[number], string>;
    const wrong = wrongIn({ name, ...(about.trim() && { about }) });
    if (wrong) return setSaid(wrong.words), goToPart(wrong.id);
    const off = sites.find((site) => !LINKS[site].test(links[site]));
    if (off) return setSaid(f.linkWrong(f[off].label)), goToPart(off);
    const { hair, shirt } = readMe();
    const got = await add('profiles', { uid: me()!, name: name.trim(), about: about.trim(), ...links, hair, shirt }, me()!);
    if (got.ok) return onSent();
    setSaid(got.why === 'closed' ? f.failed : f.offline);
  }
  return (
    <form onSubmit={send} noValidate className="mt-10 grid max-w-[46rem] gap-7">
      <NameBox value={boxes.name} onChange={set('name')} />
      <TextArea id="about" {...f.about} rows={3} max={300} value={boxes.about} onChange={set('about')} />
      <fieldset>
        <legend className="voice-3 text-2xl">{f.links}</legend>
        <p className="mt-2">{adult ? f.linksText : f.linksAge}</p>
        {adult &&
          sites.map((site) => (
            <div key={site} className="mt-5">
              <label htmlFor={site} lang="en" className="block font-semibold">
                {f[site].label}
              </label>
              <p id={`${site}-hint`} className="text-base text-soft wrap-anywhere">
                {f[site].hint}
              </p>
              <input id={site} type="url" inputMode="url" aria-describedby={`${site}-hint`} autoComplete="off" maxLength={200} className="field mt-2" value={boxes[site]} onChange={(e) => set(site)(e.target.value)} />
            </div>
          ))}
      </fieldset>
      <p>{f.faceText}</p>
      <div>
        <button type="submit" className="btn max-sm:w-full">
          {f.save}
        </button>
        <p role="status" className="mt-3 font-semibold">
          {said || (profile?.status === 'pending' && f.saved)}
        </p>
      </div>
    </form>
  );
}

type Waiting = { kind: Kind; it: Post | Comment | Profile };
/** What waits for the team. The rules show this to nobody else, so for them there is nothing here. */
export function Queue() {
  const { got, again } = useAsked('queue', async (): Promise<Got<Waiting[]>> => {
    const all: Waiting[] = [];
    for (const kind of ['posts', 'comments', 'profiles'] as const) {
      const some = await list(kind, { status: 'pending' }, undefined, 50);
      if (!some.ok) return some;
      all.push(...some.value.map((it) => ({ kind, it })));
    }
    return { ok: true, value: all };
  });
  const [said, setSaid] = useState('');
  if (!got?.ok) return null;
  return (
    <section aria-labelledby="queue" className="mb-16">
      <h2 id="queue" className="section-title">
        {f.queue(got.value.length)}
      </h2>
      {!got.value.length && <p className="mt-3">{f.queueNone}</p>}
      <p role="status" className="mt-2 font-semibold empty:hidden">
        {said}
      </p>
      <ul className="mt-5 grid gap-4 empty:hidden">
        {got.value.map(({ kind, it }) => (
          <li key={it.id} className="post">
            <p className="flex flex-wrap gap-x-5 text-base">
              <span className="flex min-h-11 items-center font-semibold">{f.kinds[kind]}</span>
              {'community' in it && <Tag id={it.community} />}
              {'post' in it && (
                <Link href={`/community/?post=${it.post}`} className="link">
                  {f.kinds.posts}
                </Link>
              )}
              <By {...it} />
            </p>
            {'title' in it && <h3 className="voice-3 text-2xl wrap-anywhere">{it.title}</h3>}
            <p className="max-w-[70ch] whitespace-pre-line wrap-anywhere">{'text' in it ? it.text : [it.about, it.linkedin, it.facebook].filter(Boolean).join('\n')}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-7">
              <button
                type="button"
                className="btn btn-quiet"
                onClick={async () => {
                  const { ok } = await approve(kind, it);
                  setSaid(ok ? '' : f.changed);
                  again();
                }}
              >
                {f.approve}
                <span className="sr-only">: {'title' in it ? it.title : it.name}</span>
              </button>
              <Remove kind={kind} id={it.id} onGone={again} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
