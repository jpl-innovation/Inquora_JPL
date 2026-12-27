'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Pile } from '@/components/art/cover-art';
import { PosterSheet } from '@/components/project/poster-sheet';
import { ReportPaper } from '@/components/project/report-paper';
import { Balance } from '@/components/source-detective/balance';
import { Band } from '@/components/ui/band';
import { CopyButton } from '@/components/ui/copy-button';
import { question, sources } from '#content/source-detective/sources';
import { t } from '#words';
import { profileRows, showDate, type Row } from '@/lib/profile';
import { textOf, titleOf } from '@/lib/record';
import { openAgain, profiles, sheets, works } from '@/lib/save';
import { sheetRows } from '@/lib/sheet';
import { deleteSaved, readSaved } from '@/lib/storage';
import type { InquiryProfile, SavedOutput, SourceSheet, Worksheet } from '@/lib/types';
import { isMission } from '@/lib/missions/ids';
import { madeUpIn, workRows, workTitle } from '@/lib/worksheet';
import { ProfileForm, SheetForm, WorkForm } from './edit-forms';
import { History } from './history';
import { RecordEdit } from './record-edit';

function Message({ title, text }: { title: string; text?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []); // also read out when it replaces a record that was just deleted
  return (
    <Band tone="mint" tall art={<Pile />}>
      <h1 ref={heading} tabIndex={-1}>
        {title}
      </h1>
      {text && <p className="band-lead">{text}</p>}
      <Link href="/my-research/" transitionTypes={['back']} className="btn mt-8">
        {t.profile.back}
      </Link>
    </Band>
  );
}

export function RecordView() {
  const id = useSearchParams().get('id') ?? '';
  return <SavedRecord key={id} id={id} />;
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="mt-8">
      {rows.map(({ label, text }) => (
        <div key={label} className="grid gap-x-6 border-b-[1.5px] border-line py-3 md:grid-cols-[14rem_minmax(0,1fr)]">
          <dt className="font-semibold">{label}</dt>
          <dd className="whitespace-pre-line">{text}</dd>
        </div>
      ))}
      <div className="hidden min-h-40 grid-cols-[14rem_minmax(0,1fr)] gap-x-6 py-3 print:grid">
        <dt className="font-semibold">{t.profile.teacher}</dt>
        <dd />
      </div>
    </dl>
  );
}

const small = 'mt-7 font-body text-base font-normal text-soft';
const large = 'voice-3 font-head text-[clamp(1.9rem,1.3rem+2.8vw,3.4rem)] leading-[1.18]';

function Profile({ record }: { record: InquiryProfile }) {
  const p = t.profile;
  return (
    <>
      {record.firstQuestion.trim() && (
        <>
          <h2 className={small}>{p.first}</h2>
          <p className="voice-0 font-head text-[clamp(1.6rem,1.2rem+2vw,2.75rem)] leading-tight">{record.firstQuestion}</p>
        </>
      )}
      <h2 className={small}>{p.now}</h2>
      <p lang={record.lang} className={large}>
        <span className="mark">{record.question}</span>
      </p>
      <Rows rows={profileRows(record)} />
    </>
  );
}

function Sheet({ record }: { record: SourceSheet }) {
  const l = t.sheet;
  const { kind, publisher, year, title } = sources[record.chosen];
  return (
    <>
      <h2 className={small}>{l.question}</h2>
      <p lang="en" className="voice-1 font-head text-[clamp(1.35rem,1.1rem+1.2vw,2rem)] leading-tight">
        {question.en}
      </p>
      <h2 className={small}>{l.chosen}</h2>
      <p className={large}>
        <span className="mark">{title}</span>
      </p>
      <p className="mt-2">
        {l.source(record.picked.indexOf(record.chosen))}: {kind}, {publisher}, {year}. {l.madeUp}
      </p>
      <h2 className="mt-10 mb-4 text-3xl">{l.ratings}</h2>
      <Balance picked={record.picked} ratings={record.ratings} />
      <Rows rows={sheetRows(record)} />
    </>
  );
}

function Work({ record }: { record: Worksheet }) {
  const rows = workRows(record.kind, record);
  const project = record.kind === 'research-project';
  const title = workTitle(record.kind, record);
  return (
    <>
      <h2 className={small}>{project ? 'Research question' : rows[0]?.label}</h2>
      <p className={title.length > 160 ? 'mt-1 max-w-[60ch] text-xl whitespace-pre-line wrap-anywhere' : large}>
        <span className="mark">{title}</span>
      </p>
      {madeUpIn(record.kind) && <p className="mt-3 max-w-[76ch]">{madeUpIn(record.kind)}</p>}
      {project ? (
        <>
          <ReportPaper draft={record} className="mt-10" />
          <PosterSheet draft={record} className="mt-10" />
          <details className="no-print mt-8">
            <summary className="link">{t.project.all}</summary>
            <Rows rows={rows} />
          </details>
        </>
      ) : (
        <Rows rows={rows.filter((row, i) => i > 0 || row.text.trim() !== title)} />
      )}
    </>
  );
}

const nameOf = (record: SavedOutput) => (record.kind === 'source-sheet' ? t.sheet.heading : record.kind === 'inquiry-profile' ? t.profile.heading : t.works[record.kind].name);
/** A saved piece of work, whatever kind it is. */
export const RecordBody = ({ record }: { record: SavedOutput }) =>
  record.kind === 'source-sheet' ? <Sheet record={record} /> : record.kind === 'inquiry-profile' ? <Profile record={record} /> : <Work record={record} />;

function SavedRecord({ id }: { id: string }) {
  const p = t.profile;
  const [got] = useState(() => readSaved(id));
  const [record, setRecord] = useState(got.ok ? got.value : null);
  const [mode, setMode] = useState<'view' | 'edit' | 'edited' | 'deleted'>('view');
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (mode === 'edited') title.current?.focus();
    if (mode !== 'view') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [mode]);

  if (!got.ok) return got.why === 'blocked' ? <Message title={t.myResearch.title} text={t.myResearch.blocked} /> : <Message title={p.unreadableTitle} text={p.unreadableText} />;
  if (mode === 'deleted') return <Message title={t.myResearch.deleted} />;
  if (!record) return <Message title={p.notFoundTitle} text={p.notFoundText} />;
  if (mode === 'edit') {
    const after = {
      onCancel: () => setMode('view'),
      onSaved: (next: SavedOutput) => {
        setRecord(next);
        setMode('edited');
      },
    };
    if (record.kind === 'source-sheet') return <RecordEdit work={sheets} record={record} {...after}>{(props) => <SheetForm {...props} />}</RecordEdit>;
    if (record.kind === 'inquiry-profile') return <RecordEdit work={profiles} record={record} {...after}>{(props) => <ProfileForm {...props} />}</RecordEdit>;
    const { kind } = record;
    if (kind !== 'research-project' && !isMission(kind)) return <RecordEdit work={works[kind]} record={record} {...after}>{(props) => <WorkForm {...props} kind={kind} />}</RecordEdit>;
  }

  return (
    <article>
      <Band tone="mint" book={record.id}>
        <Link href="/my-research/" transitionTypes={['back']} className="link no-print">
          {p.back}
        </Link>
        <h1 ref={title} tabIndex={-1}>
          {nameOf(record)}
        </h1>
        <p className="mt-3">{showDate(record.updatedAt)}</p>
      </Band>
      <div className="page pb-16">
        <p role="status" className="mt-4 empty:hidden">
          {mode === 'edited' ? t.edit.done : ''}
        </p>
        <RecordBody record={record} />
        <div className="no-print mt-9 flex flex-wrap items-start gap-4">
          {record.kind !== 'source-sheet' && record.kind !== 'inquiry-profile' && (record.kind === 'research-project' || isMission(record.kind)) ? (
            <KeepGoing record={record} />
          ) : (
            <button type="button" className="btn" onClick={() => setMode('edit')}>
              {p.edit}
            </button>
          )}
          <button type="button" className="btn btn-quiet" onClick={() => window.print()}>
            {p.print}
          </button>
          <CopyButton text={textOf(record)} label={p.copy} done={p.copied} failed={p.copyFailed} />
          <DeleteButton record={record} onDeleted={() => setMode('deleted')} />
        </div>
        <History key={record.updatedAt} record={record} />
      </div>
    </article>
  );
}

/** A project is worked on in its pathway and a mission in its stages, so each goes back on the desk first. */
function KeepGoing({ record }: { record: Worksheet }) {
  const router = useRouter();
  const mission = isMission(record.kind);
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        if (openAgain(record) || (window.confirm(mission ? t.mission.swap : t.project.swap) && openAgain(record, true))) router.push(mission ? `/simulation/${record.kind}/` : '/milestones/research-report/');
      }}
    >
      {mission ? t.mission.keepGoing : t.project.keepGoing}
    </button>
  );
}

function DeleteButton({ record, onDeleted }: { record: SavedOutput; onDeleted: () => void }) {
  const d = t.deleteDialog;
  const title = titleOf(record);
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button type="button" className="link min-h-[52px] sm:ml-auto" onClick={() => dialog.current?.showModal()}>
        {t.profile.delete}
      </button>
      <dialog ref={dialog} aria-labelledby="delete-title" className="m-auto w-[min(30rem,calc(100vw-32px))] overscroll-contain rounded-lg bg-sheet p-6 text-ink backdrop:bg-night/50">
        <h2 id="delete-title" className="text-2xl">
          {d.title(t.works[record.kind].name)}
        </h2>
        <p lang={title.lang} className="mt-3 font-semibold wrap-anywhere">
          {title.text}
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
