'use client';

import Link from 'next/link';
import { useState } from 'react';
import { arts, Cover, toneOf } from '@/components/art/cover';
import { recordUrl } from '@/components/lesson/save-box';
import { looks } from '@/components/ui/shelf';
import { TabOnly } from '@/components/ui/permission';
import { StillAsking } from '@/components/ui/still-asking';
import { Opens } from '@/components/ui/turn';
import { t } from '#words';
import { showDate } from '@/lib/profile';
import { titleOf } from '@/lib/record';
import { profiles, works } from '@/lib/save';
import { listSaved } from '@/lib/storage';
import { isMission } from '@/lib/missions/ids';
import type { SavedOutput } from '@/lib/types';
import { CarryWork } from './carry-work';
import { MyCard } from './my-card';

const outputs = [profiles, works['paper-detective'], works['evidence-argument'], works['citation-record'], works['knowledge-brief']];

function Books({ records }: { records: SavedOutput[] }) {
  return (
    <ul className="desk-books mt-8">
      {records.map((r) => (
        <li key={r.id}>
          <Link href={recordUrl(r.id)} className="book">
            <Opens name={r.id}>
              <Cover tone={toneOf(r.id)} art={arts[r.kind]}>
                <h3 lang={titleOf(r).lang} className="voice-3 plate-question">
                  {titleOf(r).text}
                </h3>
                <p lang="en" className="plate-line">
                  {t.works[r.kind].name}
                </p>
              </Cover>
            </Opens>
          </Link>
          <p className="mt-3">{t.myResearch.updated(showDate(r.updatedAt))}</p>
        </li>
      ))}
    </ul>
  );
}

/** The five outputs of Stage 1, then the projects of Stage 2. */
export function SavedList() {
  const m = t.myResearch;
  const [{ records, damaged, blocked }, setSaved] = useState(listSaved);
  const [loaded, setLoaded] = useState(0); // the card reads again after a file was opened
  const projects = records.filter((r) => r.kind === 'research-project');
  const learned = records.filter((r) => r.kind !== 'research-project' && !isMission(r.kind));
  const done = records.filter((r) => isMission(r.kind));
  /** Before lesson 2 ended in a simulation it made a sheet of two sources. That one still counts. */
  const madeIn = (kind: SavedOutput['kind']) => records.find((r) => r.kind === kind) ?? (kind === 'paper-detective' ? records.find((r) => r.kind === 'source-sheet') : undefined);
  if (blocked)
    return (
      <p role="alert" className="flex max-w-[66ch] gap-3">
        <StillAsking />
        {m.blocked}
      </p>
    );
  return (
    <div>
      <MyCard key={loaded} />
      {records.length > 0 && <TabOnly className="mb-6 max-w-[66ch] font-semibold" />}
      {damaged > 0 && (
        <p className="mb-6 flex max-w-[66ch] gap-3">
          <StillAsking />
          {m.damaged(damaged)}
        </p>
      )}
      <section aria-labelledby="portfolio">
        <h2 id="portfolio" lang="en" className="section-title">
          {m.portfolio}
        </h2>
        <p className="mt-3">{m.portfolioText(outputs.filter(({ kind }) => madeIn(kind)).length)}</p>
        <ul className="kit">
          {outputs.map(({ kind, lesson }, i) => {
            const made = madeIn(kind);
            return (
              <li key={kind}>
                <Link href={made ? recordUrl(made.id) : `/milestones/${lesson}/`} tabIndex={-1} aria-hidden="true" className={`book ${made ? '' : 'pale'}`}>
                  <Cover {...looks[lesson]!}>
                    <span className="plate-line">{t.milestone(i + 1)}</span>
                  </Cover>
                </Link>
                <div className="mt-3 flex gap-2.5">
                  <StillAsking done={made !== undefined} />
                  {made ? (
                    <span lang="en" className="font-semibold">
                      {t.works[made.kind].name}
                    </span>
                  ) : (
                    <Link href={`/milestones/${lesson}/`} className="link -mt-2.5 py-2.5">
                      {kind === 'paper-detective' ? m.makeCheck : m.make(t.works[kind].name)}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {learned.length > 0 && <Books records={learned} />}
      </section>
      {done.length > 0 && (
        <section aria-labelledby="missions" className="mt-16">
          <h2 id="missions" className="section-title">
            {m.missions}
          </h2>
          <p className="mt-3 max-w-[66ch]">{m.missionsText}</p>
          <Books records={done} />
        </section>
      )}
      <section aria-labelledby="projects" className="mt-16">
        <h2 id="projects" lang="en" className="section-title">
          {m.projects}
        </h2>
        <p className="mt-3 max-w-[66ch]">{m.projectsText}</p>
        {projects.length > 0 ? (
          <Books records={projects} />
        ) : (
          <>
            <p className="mt-2">{m.projectNone}</p>
            <Link href="/milestones/research-report/" className="btn btn-quiet mt-5 max-sm:w-full">
              {m.projectStart}
            </Link>
          </>
        )}
      </section>
      {records.length > 0 && (
        <section aria-labelledby="all-in-one" className="mt-16">
          <h2 id="all-in-one" className="section-title">
            {t.printAll.section}
          </h2>
          <p className="mt-3 max-w-[66ch]">{t.printAll.text}</p>
          <Link href="/my-research/print/" className="btn btn-quiet mt-5 max-sm:w-full">
            {t.printAll.open}
          </Link>
        </section>
      )}
      <CarryWork why={m.privacy} onLoaded={() => (setSaved(listSaved()), setLoaded(loaded + 1))} />
    </div>
  );
}
