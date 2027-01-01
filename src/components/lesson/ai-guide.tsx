'use client';

import { useState } from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import { t } from '#words';

/** What the student may give to an AI. It can be read and changed here first, because it holds their own words. */
export function AiGuide({ prompt }: { prompt: string }) {
  const a = t.ai;
  const [mine, setMine] = useState<{ from: string; text: string } | null>(null);
  const text = mine?.from === prompt ? mine.text : prompt; // their work changed since: begin again from the new words
  return (
    <section aria-labelledby="ai-guide" className="panel cut tone-mint mt-14">
      <h2 id="ai-guide" className="voice-3 text-3xl">
        {a.title}
      </h2>
      <p className="mt-2 max-w-[66ch]">
        <strong className="font-semibold">{a.optional}</strong> {a.lead}
      </p>
      <p className="mt-3 max-w-[66ch]">{a.declare}</p>
      <label htmlFor="ai-text" className="mt-6 block font-semibold">
        {a.box}
      </label>
      <p id="ai-text-hint" className="max-w-[66ch]">
        {a.boxHint}
      </p>
      <textarea id="ai-text" aria-describedby="ai-text-hint" className="field mt-2 max-h-96" rows={10} value={text} onChange={(e) => setMine({ from: prompt, text: e.target.value })} />
      <h3 className="mt-6 text-xl">{a.agesTitle}</h3>
      <ul className="mt-1 max-w-[66ch] list-disc pl-5">
        {a.ages.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="mt-2 max-w-[66ch]">{a.agesNote}</p>
      <p className="mt-2 max-w-[66ch]">{a.young}</p>
      <div className="mt-5">
        <CopyButton key={text} text={text} label={a.copy} done={a.copied} failed={a.failed} />
      </div>
    </section>
  );
}
