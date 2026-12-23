'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import { t } from '@/i18n/vi';
import { profileRows, profileText, showDate } from '@/lib/profile';
import { deleteSaved, readSaved } from '@/lib/storage';
import type { InquiryProfile } from '@/lib/types';
import { ProfileEdit } from './profile-edit';

function Message({ title, text }: { title: string; text?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []); // also read out when it replaces a profile that was just deleted
  return (
    <div className="page pt-8 pb-16">
      <h1 ref={heading} tabIndex={-1} className="text-4xl">
        {title}
      </h1>
      {text && <p className="mt-3 max-w-[60ch]">{text}</p>}
      <Link href="/my-research/" className="btn btn-quiet mt-8">
        {t.profile.back}
      </Link>
    </div>
  );
}

export function ProfileView() {
  const id = useSearchParams().get('id') ?? '';
  return <Profile key={id} id={id} />;
}

function Profile({ id }: { id: string }) {
  const p = t.profile;
  const [got] = useState(() => readSaved(id));
  const [record, setRecord] = useState(got.ok ? got.value : null);
  const [mode, setMode] = useState<'view' | 'edit' | 'edited' | 'deleted'>('view');
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (mode === 'edited') title.current?.focus();
    if (mode !== 'view') window.scrollTo(0, 0);
  }, [mode]);

  if (!got.ok) return got.why === 'blocked' ? <Message title={t.myResearch.title} text={t.myResearch.blocked} /> : <Message title={p.unreadableTitle} text={p.unreadableText} />;
  if (mode === 'deleted') return <Message title={t.myResearch.deleted} />;
  if (!record) return <Message title={p.notFoundTitle} text={p.notFoundText} />;
  if (mode === 'edit') {
    return (
      <ProfileEdit
        record={record}
        onCancel={() => setMode('view')}
        onSaved={(next) => {
          setRecord(next);
          setMode('edited');
        }}
      />
    );
  }

  return (
    <article className="page pt-6 pb-16">
      <Link href="/my-research/" className="link no-print">
        {p.back}
      </Link>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 border-b-[3px] border-ink pb-2">
        <h1 ref={title} tabIndex={-1} className="voice-3 text-3xl">
          {p.heading}
        </h1>
        <p>{showDate(record.updatedAt)}</p>
      </div>
      <p role="status" className="mt-4 empty:hidden">
        {mode === 'edited' ? t.edit.done : ''}
      </p>
      {record.firstQuestion.trim() && (
        <>
          <h2 className="mt-7 font-body text-base font-normal text-soft">{p.first}</h2>
          <p className="voice-0 font-head text-[clamp(1.6rem,1.2rem+2vw,2.75rem)] leading-tight">{record.firstQuestion}</p>
        </>
      )}
      <h2 className="mt-7 font-body text-base font-normal text-soft">{p.now}</h2>
      <p lang={record.lang} className="voice-3 font-head text-[clamp(1.9rem,1.3rem+2.8vw,3.4rem)] leading-[1.18]">
        <span className="mark">{record.question}</span>
      </p>
      <dl className="mt-8">
        {profileRows(record).map(({ label, text }) => (
          <div key={label} className="grid gap-x-6 border-b-[1.5px] border-line py-3 md:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="font-semibold">{label}</dt>
            <dd className="whitespace-pre-line">{text}</dd>
          </div>
        ))}
        <div className="hidden min-h-40 grid-cols-[14rem_minmax(0,1fr)] gap-x-6 py-3 print:grid">
          <dt className="font-semibold">{p.teacher}</dt>
          <dd />
        </div>
      </dl>
      <div className="no-print mt-9 flex flex-wrap items-start gap-4">
        <button type="button" className="btn" onClick={() => setMode('edit')}>
          {p.edit}
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => window.print()}>
          {p.print}
        </button>
        <CopyButton text={profileText(record)} label={p.copy} done={p.copied} failed={p.copyFailed} />
        <DeleteButton record={record} onDeleted={() => setMode('deleted')} />
      </div>
    </article>
  );
}

function DeleteButton({ record, onDeleted }: { record: InquiryProfile; onDeleted: () => void }) {
  const d = t.deleteDialog;
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button type="button" className="link min-h-[52px] sm:ml-auto" onClick={() => dialog.current?.showModal()}>
        {t.profile.delete}
      </button>
      <dialog ref={dialog} aria-labelledby="delete-title" className="m-auto w-[min(30rem,calc(100vw-32px))] overscroll-contain rounded-lg bg-white p-6 text-ink backdrop:bg-ink/50">
        <h2 id="delete-title" className="text-2xl">
          {d.title}
        </h2>
        <p lang={record.lang} className="mt-3 font-semibold wrap-anywhere">
          {record.question}
        </p>
        <p className="mt-2">{d.text}</p>
        <p role="alert" className="mt-2 font-semibold empty:hidden">
          {failed ? d.failed : ''}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-quiet" autoFocus onClick={() => dialog.current?.close()}>
            {d.no}
          </button>
          <button type="button" className="btn" onClick={() => (deleteSaved(record.id).ok ? onDeleted() : setFailed(true))}>
            {d.yes}
          </button>
        </div>
      </dialog>
    </>
  );
}
