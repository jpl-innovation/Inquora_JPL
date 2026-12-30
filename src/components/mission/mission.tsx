'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { addTransitionType, startTransition, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { SaveBox } from '@/components/lesson/save-box';
import { useDraft, type DraftOf } from '@/components/lesson/use-draft';
import { Gaps } from '@/components/ui/gaps';
import { Glide } from '@/components/ui/glide';
import { SaveProblem } from '@/components/ui/save-problem';
import { StillAsking } from '@/components/ui/still-asking';
import { TheoryBook } from '@/components/ui/theory-book';
import { Opens, Turn } from '@/components/ui/turn';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import { blockNames, missionRows, missions, missionTitle, nameOfBlock, openIn, shownIn, tally } from '@/lib/missions';
import type { MissionId } from '@/lib/missions/ids';
import type { Block, Mission as MissionType } from '@/lib/missions/type';
import { works } from '@/lib/save';
import { emptyWork, readExercise, SHORT, writeExercise } from '@/lib/storage';
import type { WorkDraft } from '@/lib/types';
import { AskTask } from './ask-task';
import { ChartTask } from './chart-task';
import { ExploreTask } from './explore-task';
import { MateSays } from './mate';
import { NumberTask } from './number-task';
import { OrderTask } from './order-task';
import { PaperAtHand, PaperCredit } from './paper';
import { ReadTask } from './read-task';
import { Rich } from './rich';
import { SheetTask } from './sheet-task';
import { SortTask } from './sort-task';
import { theoryFor } from './theories';
import { TreeTask } from './tree-task';
import { WriteTask } from './write-task';

const END = 'end';

function Task({ block, mission, ...props }: DraftOf<WorkDraft> & { block: Block; mission: MissionType }) {
  switch (block.type) {
    case 'read': return <ReadTask block={block} />;
    case 'ask': return <AskTask block={block} {...props} />;
    case 'sort': return <SortTask block={block} {...props} />;
    case 'order': return <OrderTask block={block} {...props} />;
    case 'number': return <NumberTask block={block} {...props} />;
    case 'write': return <WriteTask block={block} mission={mission} {...props} />;
    case 'tree': return <TreeTask block={block} {...props} />;
    case 'explore': return <ExploreTask block={block} {...props} />;
    case 'sheet': return <SheetTask block={block} {...props} />;
    case 'chart': return <ChartTask block={block} {...props} />;
  }
}

/** What the student made, how it went, and what is worth another look. */
function Finished({ id, draft, go }: { id: MissionId; draft: WorkDraft; go: (stage: string) => void }) {
  const m = t.mission;
  const mission = missions[id];
  const { first, all, again } = tally(mission, draft);
  const rows = missionRows(id, draft).filter((row) => row.text);
  return (
    <>
      <section aria-labelledby="piece" className="page-sheet stamped">
        <h2 id="piece" className="voice-3 text-[clamp(1.75rem,1.3rem+1.7vw,2.75rem)] leading-[1.06]">
          {mission.piece.title}
        </h2>
        <dl className="mt-5 grid gap-5">
          {rows.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="max-w-[76ch] whitespace-pre-line wrap-anywhere">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-base text-soft">{mission.note}</p>
      </section>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {all > 0 && (
          <section aria-labelledby="went" className="panel cut tone-mint">
            <h2 id="went" className="voice-3 text-3xl leading-tight">
              {m.score(first, all)}
            </h2>
            {again.length > 0 ? (
              <>
                <p className="mt-2">{m.again}</p>
                <ul className="mt-2 grid gap-2">
                  {again.map(({ stage, names }) => (
                    <li key={stage.id}>
                      <button type="button" className="link" onClick={() => go(stage.id)}>
                        {stage.title}
                      </button>
                      <p className="text-base">{names.slice(0, 4).join('; ')}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-2">{m.allClear}</p>
            )}
          </section>
        )}
        <section aria-labelledby="remember" className={`panel cut tone-yellow ${all ? '' : 'md:col-span-2'}`}>
          <h2 id="remember" className="font-body text-base font-normal">
            {m.remember}
          </h2>
          <p className="voice-3 mt-1 font-head text-2xl leading-tight">{mission.close}</p>
        </section>
      </div>
    </>
  );
}

/** Names the page after the stage that is open, and starts each new stage at its top. `asked` is the stage in the address. */
function useStage(asked: string | null, now: string, title: string) {
  const shown = useRef(now);
  useLayoutEffect(() => {
    document.title = `${title} | INQUORA`;
    // So the Back button can return here, and an address of a stage that is still shut does not open it later by itself.
    // Not the address of this moment: somebody may have pressed Back while the stage was still coming in.
    if (asked !== now) window.history.replaceState(null, '', `?stage=${now}`);
    if (shown.current === now) return;
    shown.current = now;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  }, [asked, now, title]);
}

/** A mission: one stage at a time, kept as the student goes, and a finished piece at the end. */
export function Mission({ id }: { id: MissionId }) {
  const m = t.mission;
  const mission = missions[id];
  const work = works[id];
  const name = t.works[id].name;
  const { draft, update, replace, problem, retry } = useDraft(work, 'exercise');
  const [progress, setProgress] = useState(() => readExercise(id));
  const [stuck, setStuck] = useState(false);
  const left = useRef<HTMLDivElement>(null);
  const { stages } = mission;
  const ids = [...stages.map((stage) => stage.id), END];
  // A stage opens once every one before it is done; one that was open stays open while an answer is being changed.
  const firstOpen = stages.findIndex((stage) => openIn(draft, stage).length > 0);
  const furthest = Math.max(firstOpen < 0 ? ids.length - 1 : firstOpen, ids.indexOf(draft.picks['@far'] ?? ''));
  const asked = useSearchParams().get('stage');
  const index = Math.max(0, Math.min(furthest, ids.indexOf(asked ?? draft.picks['@stage'] ?? '')));
  const now = ids[index]!;
  const stage = stages[index];
  const open = stage ? openIn(draft, stage) : [];

  function go(to: string) {
    const at = ids.indexOf(to);
    setStuck(false);
    update({ picks: { ...draft.picks, '@stage': to, '@far': ids[Math.max(at, ids.indexOf(draft.picks['@far'] ?? ''))]! } });
    startTransition(() => {
      if (at < index) addTransitionType('back');
      window.history.pushState(null, '', `?stage=${to}`);
    });
  }
  function next() {
    if (open.length === 0) return go(ids[index + 1]!);
    setStuck(true);
    requestAnimationFrame(() => left.current?.focus());
  }
  function jump(event: MouseEvent, to: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // let the browser open a new tab
    event.preventDefault();
    go(to);
  }
  const title = stage ? stage.title : m.doneTitle;
  useStage(asked, now, `${title} | ${name}`);

  return (
    <>
      <Opens name={id}>
        <div data-band={mission.tone} className={`band lesson-top tone-${mission.tone}`}>
          <div className="page">
            <nav aria-label={m.tracker(name)}>
              <p className="mb-2.5 font-semibold lg:hidden">{m.where(index + 1, ids.length)}</p>
              <div className="tabs glides">
                <ol className="flex w-full gap-1">
                  {ids.map((to, i) => {
                    const label = stages[i]?.name ?? m.doneTab;
                    const finished = i < stages.length ? i < furthest && openIn(draft, stages[i]!).length === 0 : progress.savedId !== null;
                    const inside = (
                      <>
                        <StillAsking done={finished} />
                        <span className="max-lg:sr-only">
                          {label}
                          <span className="sr-only">{finished ? `, ${t.shell.done}` : i > furthest ? `, ${m.locked}` : ''}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={to}>
                        {i > furthest ? (
                          <span className="tab tab-shut">{inside}</span>
                        ) : (
                          <a href={`?stage=${to}`} onClick={(e) => jump(e, to)} aria-current={to === now ? 'step' : undefined} className="tab">
                            {inside}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ol>
                <Glide at="[aria-current]" now={now} />
              </div>
            </nav>
            <h1 tabIndex={-1}>
              <span key={now} className="rise block">
                {title}
              </span>
            </h1>
          </div>
        </div>
      </Opens>

      <div className="page pt-9 pb-14">
        <Turn id={now}>
          {stage ? (
            <>
              {index === 0 && (
                <section aria-labelledby="about" className="mb-9 max-w-[70ch]">
                  <h2 id="about" lang="en" className="section-title">
                    {name}
                  </h2>
                  <p className="mt-3 text-lg">
                    {t.works[id].lead} {m.minutes(mission.minutes)}.
                  </p>
                  <p className="mt-2 text-lg">
                    <span className="font-semibold">{m.makes}:</span> {mission.piece.title}.
                  </p>
                  <p className="mt-2 text-base text-soft">{mission.note}</p>
                </section>
              )}
              <MateSays who={stage.say.who}>
                <p className="text-lg">
                  <Rich text={stage.say.text} />
                </p>
              </MateSays>
              <div className="mt-8 grid grid-cols-1 gap-12">
                {shownIn(draft, stage).map((block) => (
                  <Task key={block.id} block={block} mission={mission} draft={draft} update={update} />
                ))}
              </div>
              {mission.real && (
                <div className="mt-12">
                  <PaperAtHand />
                </div>
              )}
            </>
          ) : (
            <>
              <MateSays who="linh">
                <p className="text-lg">{m.doneSay}</p>
              </MateSays>
              <div className="mt-8">
                <Finished id={id} draft={draft} go={go} />
              </div>
              {!SHORT.includes(mission.lesson) && ( // that lesson saves it, in its last step
                <section aria-labelledby="save" className="mt-14">
                  <h2 id="save" className="section-title mb-6">
                    {m.keep}
                  </h2>
                  <SaveBox
                    work={work}
                    draft={draft}
                    label={missionTitle(id, draft)}
                    tone={mission.tone}
                    madeIn="exercise"
                    savedId={progress.savedId}
                    words={blockNames(mission)}
                    onSaved={(record) => {
                      const kept = { savedId: record.id, finishedAt: progress.finishedAt ?? record.updatedAt };
                      setProgress(kept);
                      writeExercise(id, kept);
                    }}
                    onFix={(part) => go(stages.find((s) => s.blocks.some((b) => b.id === part))!.id)}
                    onNew={() => {
                      const kept = { ...progress, savedId: null };
                      replace(emptyWork());
                      setProgress(kept);
                      writeExercise(id, kept);
                      startTransition(() => {
                        addTransitionType('back');
                        window.history.pushState(null, '', `?stage=${ids[0]}`);
                      });
                    }}
                  />
                </section>
              )}
              <NextMission after={id} />
            </>
          )}
          {mission.real && <PaperCredit />}
        </Turn>
        {stuck && open.length > 0 && <Gaps ref={left} className="mt-10" title={m.left(open.length)} gaps={open.map((b) => b.id)} words={Object.fromEntries(open.map((b) => [b.id, nameOfBlock(b)]))} onFix={goToPart} />}
        <div className="mt-12 flex items-center justify-between gap-4">
          {index > 0 ? (
            <button type="button" className="btn btn-quiet" onClick={() => go(ids[index - 1]!)}>
              {t.shell.back}
            </button>
          ) : (
            <Link href="/simulation/" transitionTypes={['back']} className="link">
              {m.library}
            </Link>
          )}
          {stage ? (
            <button type="button" className="btn" onClick={next}>
              {t.shell.next}
            </button>
          ) : (
            <Link href="/simulation/" transitionTypes={['back']} className="link">
              {m.library}
            </Link>
          )}
        </div>
      </div>
      <TheoryBook page={mission.lesson} theory={theoryFor[mission.lesson]} />
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}

/** Where to go once a mission is finished: back to its lesson when it is a step of it, or the next one in the same pathway. */
function NextMission({ after }: { after: MissionId }) {
  const m = t.mission;
  const { lesson } = missions[after];
  if (SHORT.includes(lesson)) {
    const b = t.short.back;
    return (
      <section aria-labelledby="next" className="mt-14">
        <h2 id="next" className="section-title">
          {b.title}
        </h2>
        <p className="mt-3 max-w-[66ch]">{b.text}</p>
        <Link href={`/milestones/${lesson}/?step=look-back`} className="btn mt-5 max-sm:w-full">
          {b.go}
        </Link>
      </section>
    );
  }
  const all = Object.keys(missions) as MissionId[];
  const next = all[all.indexOf(after) + 1];
  return (
    <section aria-labelledby="next" className="mt-14">
      <h2 id="next" className="section-title">
        {next ? m.nextUp : m.noNext}
      </h2>
      {next && (
        <>
          <p className="mt-3 max-w-[66ch]">{t.works[next].lead}</p>
          <Link href={`/simulation/${next}/`} className="btn mt-5 max-sm:w-full">
            {m.open(t.works[next].name)}
          </Link>
        </>
      )}
    </section>
  );
}
