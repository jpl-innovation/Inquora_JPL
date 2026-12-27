'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ExerciseDone } from '@/components/lesson/exercise-done';
import { OpenBook } from '@/components/ui/open-book';
import { exercises, missionSkills, projectTools, type Skill } from '#content/simulations';
import { t } from '#words';
import { missions } from '@/lib/missions';
import { MISSIONS } from '@/lib/missions/ids';
import { arts } from '@/components/art/cover';

/** Lower case, without accents, so that "bieu do" also finds "biểu đồ". */
const flat = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd').replaceAll('Đ', 'D').toLowerCase();

export function SimulationLibrary() {
  const s = t.simulationList;
  const [skill, setSkill] = useState<Skill | null>(null);
  const [text, setText] = useState('');
  const words = flat(text).split(/\s+/).filter(Boolean);
  const fits = (skills: readonly Skill[], ...about: string[]) => {
    const all = flat([...about, ...skills.map((id) => s.skills[id])].join(' '));
    return (!skill || skills.includes(skill)) && words.every((word) => all.includes(word));
  };
  const lessons = exercises.filter(({ id, skills }) => fits(skills, s.exercises[id].name, s.exercises[id].text));
  const real = MISSIONS.filter((id) => fits(missionSkills[id], t.works[id].name, t.works[id].lead));
  const stageOf = (id: (typeof MISSIONS)[number]) => MISSIONS.indexOf(id) + 1;
  const [first, second] = [real.filter((id) => stageOf(id) <= 5), real.filter((id) => stageOf(id) > 5)];
  const tools = projectTools.filter((tool) => fits(tool.skills, tool.name, tool.text));
  const found = real.length + lessons.length + tools.length;

  return (
    <div className="page pt-10 pb-20">
      <div className="grid grid-cols-1 items-end gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <fieldset>
          <legend className="font-semibold">{s.skill}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {([null, ...Object.keys(s.skills)] as (Skill | null)[]).map((id) => (
              <label key={id ?? 'any'} className="choice min-h-[48px] px-4">
                <input type="radio" name="skill" className="sr-only" checked={skill === id} onChange={() => setSkill(id)} />
                <span className="font-semibold leading-tight">{id ? s.skills[id] : s.anySkill}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="find" className="block font-semibold">
            {s.search.label}
          </label>
          <input id="find" type="search" autoComplete="off" placeholder={s.search.hint} className="field mt-2" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </div>
      <p role="status" className="mt-5">
        {found ? s.found(found) : s.none}
      </p>
      {(skill || text) && (
        <button type="button" className="link" onClick={() => (setSkill(null), setText(''))}>
          {s.clear}
        </button>
      )}
      {real.length > 0 && (
        <section aria-labelledby="missions" className="mt-10">
          <h2 id="missions" className="section-title">
            {t.mission.libraryTitle}
          </h2>
          <p className="mt-3 max-w-[66ch]">{t.mission.libraryText}</p>
          {first.length > 0 && (
            <div className="open-books mt-6 lg:mt-14">
              {first.map((id) => (
                <OpenBook key={id} href={`/simulation/${id}/`} id={id} tone={missions[id].tone} art={arts[id]} line={t.milestone(stageOf(id))} title={t.works[id].name} text={t.works[id].lead}>
                  <ExerciseDone id={id} />
                  <Link href={`/simulation/${id}/`} className="btn max-sm:w-full">
                    {t.mission.start}
                    <span className="sr-only">: {t.works[id].name}</span>
                  </Link>
                </OpenBook>
              ))}
            </div>
          )}
          {second.length > 0 && (
            <>
              <h3 className="voice-3 mt-4 text-3xl">{t.mission.stageTwo}</h3>
              <ul className="mt-5 mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {second.map((id) => (
                  <li key={id} className="judge flex flex-col">
                    <h4 lang="en" className="voice-3 font-head text-3xl leading-[1.05]">
                      {t.works[id].name}
                    </h4>
                    <p className="mt-3 mb-2">{t.works[id].lead}</p>
                    <ExerciseDone id={id} />
                    <Link href={`/simulation/${id}/`} className="link mt-auto self-start">
                      {t.mission.start}
                      <span className="sr-only">: {t.works[id].name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
      {lessons.length > 0 && (
        <section aria-labelledby="practice">
          <h2 id="practice" className="section-title">
            {t.mission.practice}
          </h2>
          <p className="mt-3 max-w-[66ch]">{t.mission.practiceText}</p>
        <div className="open-books mt-6 lg:mt-16">
          {lessons.map(({ id, milestone, tone, art }) => (
            <OpenBook key={id} href={`/simulation/${id}/`} id={id} tone={tone} art={art} line={t.milestone(milestone)} title={s.exercises[id].name} text={s.exercises[id].text}>
              <ExerciseDone id={id} />
              <Link href={`/simulation/${id}/`} className="btn max-sm:w-full">
                {s.open}
                <span className="sr-only">: {s.exercises[id].name}</span>
              </Link>
            </OpenBook>
          ))}
        </div>
        </section>
      )}
      {tools.length > 0 && (
        <section aria-labelledby="own" className="mt-4">
          <h2 id="own" className="section-title">
            {s.projectTitle}
          </h2>
          <p className="mt-3 max-w-[66ch]">{s.projectText}</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(({ step, path, name, text }) => (
              <li key={step} className="judge flex flex-col">
                <h3 lang="en" className="voice-3 text-3xl leading-[1.05]">
                  {name}
                </h3>
                <p className="mt-3 mb-2">{text}</p>
                <Link href={`/milestones/${path}/?step=${step}`} className="link mt-auto self-start">
                  {t.myResearch.open}
                  <span className="sr-only">: {name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
