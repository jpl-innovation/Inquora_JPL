'use client';

import Link from 'next/link';
import { useState } from 'react';
import { t } from '#words';
import { flat } from './simulation-library';

export type Entry = { term: string; vi?: string | undefined; meaning: string; href: string };

/** The research words of every lesson, found by the English or the Vietnamese word, with or without accents. */
export function WordList({ all }: { all: Entry[] }) {
  const w = t.wordList;
  const [text, setText] = useState('');
  const wanted = flat(text).split(/\s+/).filter(Boolean);
  const found = all.filter(({ term, vi = '', meaning }) => {
    const about = flat(`${term} ${vi} ${meaning}`);
    return wanted.every((word) => about.includes(word));
  });
  const letters = new Map<string, Entry[]>();
  for (const entry of found) {
    const letter = /^[a-z]/i.test(entry.term) ? entry.term[0]!.toUpperCase() : '#';
    letters.set(letter, [...(letters.get(letter) ?? []), entry]);
  }
  return (
    <>
      <div className="max-w-[26rem]">
        <label htmlFor="find" className="block font-semibold">
          {w.search}
        </label>
        <input id="find" type="search" autoComplete="off" placeholder={w.hint} className="field mt-2" value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <p role="status" className="mt-4">
        {found.length ? w.found(found.length) : w.none}
      </p>
      <div className="word-list">
        {[...letters].map(([letter, words]) => (
          <section key={letter} aria-label={letter}>
            <h2 aria-hidden="true">{letter}</h2>
            <dl>
              {words.map(({ term, vi, meaning, href }) => (
                <div key={term}>
                  <dt>
                    <Link prefetch={false} href={href} lang="en" className="voice-3 font-head">
                      {term}
                    </Link>
                    {vi && <span className="block font-semibold">{vi}</span>}
                  </dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
