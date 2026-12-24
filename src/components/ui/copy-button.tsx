'use client';

import { useState } from 'react';

type Props = { text: string; label: string; done: string; failed: string; plain?: boolean };

/** Copies text. Where the browser refuses, shows the text already selected instead. */
export function CopyButton({ text, label, done, failed, plain }: Props) {
  const [result, setResult] = useState<'' | 'done' | 'failed'>('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult('done');
    } catch {
      setResult('failed');
    }
  }
  return (
    <div>
      <button type="button" className={plain ? 'link' : 'btn btn-quiet'} onClick={copy}>
        {label}
      </button>
      <p role="status" className="mt-2 empty:hidden">
        {result && <span className="swap block">{result === 'done' ? done : failed}</span>}
      </p>
      {result === 'failed' && <textarea readOnly aria-label={label} className="field mt-2 max-h-72 text-base" value={text} ref={(el) => { el?.focus(); el?.select(); }} />}
    </div>
  );
}
