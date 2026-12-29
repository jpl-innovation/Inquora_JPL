import { t } from '#words';

/** Questions to answer from memory. The answer waits behind a press, with the way back to the part it comes from. */
export function Recall({ all, onRead }: { all: { ask: string; answer: string; at: string }[]; onRead: (part: string) => void }) {
  const r = t.short.recall;
  return (
    <section aria-labelledby="recall">
      <h2 id="recall" className="section-title">
        {r.title}
      </h2>
      <p className="mt-3 max-w-[66ch]">{r.lead}</p>
      <ol className="mt-6 grid gap-4">
        {all.map(({ ask, answer, at }) => (
          <li key={ask} className="page-sheet">
            <h3 className="voice-3 text-2xl leading-tight">{ask}</h3>
            <details className="mt-2">
              <summary className="link">
                {r.show}
                <span className="sr-only">: {ask}</span>
              </summary>
              <p className="max-w-[66ch]">{answer}</p>
              <button type="button" className="link" onClick={() => onRead(at)}>
                {r.again}
                <span className="sr-only">: {ask}</span>
              </button>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
