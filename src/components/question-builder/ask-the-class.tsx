'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { t } from '#words';
import { classes, readyCount } from '@/lib/class';
import { drawQuestion, levelOf, type Level } from '@/lib/draw-question';
import { plain, type Piece } from '@/lib/question';
import type { Asks, Lang } from '@/lib/types';

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

function QuestionLine({ pieces, level, lang }: { pieces: Piece[]; level: Level; lang: Lang }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const now = JSON.stringify(pieces);

  useLayoutEffect(() => drawQuestion(ref.current!, JSON.parse(now), level), [now, level, lang]);

  // Measure again when the box changes width or a font arrives late.
  useEffect(() => {
    const el = ref.current!;
    let width = el.parentElement!.clientWidth;
    const again = () => drawQuestion(el, JSON.parse(now), level, false);
    const watch = new ResizeObserver(([entry]) => {
      if (Math.abs(entry!.contentRect.width - width) < 1) return;
      width = entry!.contentRect.width;
      again();
    });
    watch.observe(el.parentElement!);
    document.fonts.addEventListener('loadingdone', again);
    return () => {
      watch.disconnect();
      document.fonts.removeEventListener('loadingdone', again);
    };
  }, [now, level]);

  return (
    <>
      <div className="qbox" aria-hidden="true">
        <p ref={ref} className="q" lang={lang} />
      </div>
      <p className="sr-only" aria-live="polite">
        {t.practiceClass.questionNow} <span lang={lang}>{plain(pieces)}</span>
      </p>
    </>
  );
}

function Room({ asks, axes, turn, live, onAnother }: { asks: Asks; axes: [string, string]; turn: number; live: boolean; onAnother: () => void }) {
  const say = t.practiceClass;
  const ready = readyCount(asks) === 4;
  const { slope, points } = classes[turn % classes.length]!;
  const grade = (turn % classes.length) + 1;
  return (
    <div className={`room ${ready ? 'chart' : ''} ${turn ? 'again' : ''} ${live ? 'live' : ''}`}>
      <svg className={`trend ${ready && slope ? 'on' : ''}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" x2="100" y1={50 + slope * 42} y2={50 - slope * 42} />
      </svg>
      <ul className="asks">
        {asks.map((ask, g) => (
          <li key={g} className={ask ? '' : 'ok'}>
            {ask ?? say.parts[g]}
          </li>
        ))}
      </ul>
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} className="desk" aria-hidden="true" style={vars({ '--g': Math.floor(i / 5), '--r': i % 5 })} />
      ))}
      {Array.from({ length: 40 }, (_, i) => {
        const [g, c, r] = [Math.floor(i / 10), i % 2, Math.floor((i % 10) / 2)];
        const [x, y] = points[(g * 2 + c) * 5 + r]!;
        return (
          <i
            key={i}
            className={`seat ${asks[g] ? '' : 'ok'}`}
            aria-hidden="true"
            style={vars({
              '--g': g, '--c': c ? 1 : -1, '--r': r, '--d': (i * 7) % 10, '--a': `${((((i * 37) % 13) - 6) * 1.4).toFixed(1)}deg`,
              '--cx': x.toFixed(3), '--cy': (1 - y).toFixed(3),
            })}
          >
            <svg viewBox="0 0 22 26">
              <path d="M4 4H18A3 3 0 0 1 21 7V15A3 3 0 0 1 18 18H14.5L11 23.5 7.5 18H4A3 3 0 0 1 1 15V7A3 3 0 0 1 4 4Z" />
            </svg>
          </i>
        );
      })}
      <div className="axes" aria-hidden="true">
        <b className="y">{axes[1]}</b>
        <span className="hi">{say.high}</span>
        <span className="lo">{say.low}</span>
        <span className="x">
          <span>{say.low}</span>
          <b>{axes[0]}</b>
          <span>{say.high}</span>
        </span>
      </div>
      <div className="cap">
        <span>{ready ? say.answers(grade) : say.class(grade)}</span>
        {ready && (
          <button type="button" className="link" onClick={onAnother}>
            {say.another}
          </button>
        )}
      </div>
    </div>
  );
}

type Props = {
  pieces: Piece[];
  lang: Lang;
  asks: Asks;
  axes: [string, string];
  /** What to do next, said while someone is still asking. */
  hint: string;
  /** The same question in the other language. */
  under?: string;
};

/** The question, and a made-up class that keeps asking until every part of it is clear. */
export function AskTheClass({ pieces, lang, asks, axes, hint, under }: Props) {
  const say = t.practiceClass;
  const ready = readyCount(asks);
  const question = plain(pieces);
  const [asked, setAsked] = useState({ question: '', turn: 0 });
  const [first] = useState(question);
  const [live, setLive] = useState(false);
  if (!live && (question !== first || asked.turn)) setLive(true);
  const turn = ready === 4 && asked.question === question ? asked.turn : 0; // a new question starts with the first class
  const news = ready === 4 ? (turn ? say.others[(turn - 1) % say.others.length] : say.all) : `${ready ? say.ready(ready * 10) : say.nobody} ${hint}`;

  return (
    <>
      <div className={`ask ${under ? 'two' : ''}`}>
        <QuestionLine pieces={pieces} level={levelOf(ready)} lang={lang} />
        {under && (
          <p className="under" lang={lang === 'en' ? 'vi' : 'en'}>
            {under}
          </p>
        )}
      </div>
      <div className="board">
        <Room asks={asks} axes={axes} turn={turn} live={live} onAnother={() => setAsked({ question, turn: turn + 1 })} />
      </div>
      <p className="say" aria-live="polite">
        {news}
        {ready === 4 && <span className="sr-only"> {say.chart([0, 1, 2][turn % 3]!)}</span>}
      </p>
    </>
  );
}
