import { CRAAP, craap, sources } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import type { SourceDraft } from '@/lib/types';
import { toneOfSource } from './look';

/** Both sources on either side of the five criteria. On a phone the two sides stand under each criterion. */
export function Balance({ picked, ratings }: Pick<SourceDraft, 'picked' | 'ratings'>) {
  const s = t.sources;
  return (
    <div className="balance">
      <div className="balance-head" aria-hidden="true">
        {picked.map((id, i) => (
          <p key={id} className={`tone-${toneOfSource[id]}`}>
            <span className="block text-base">{s.source(i)}</span>
            <span className="voice-3 block font-head text-xl leading-tight">{sources[id].title}</span>
          </p>
        ))}
      </div>
      <ul>
        {CRAAP.map((c) => (
          <li key={c}>
            <h3>
              <span lang="en" className="voice-3 block text-2xl leading-none">
                {craap[c].name}
              </span>
              <span className="mt-1 block font-body text-base font-normal tracking-normal text-soft">{craap[c].vi}</span>
            </h3>
            {picked.map((id, i) => {
              const score = ratings[id]?.[c];
              return (
                <div key={id} className={`side tone-${toneOfSource[id]}`}>
                  <p className="bars">
                    <span className="score">
                      <span className="side-name">{s.source(i)}: </span>
                      {score ? `${score}/4 ${s.rates[score]}` : s.unrated}
                    </span>
                    <span aria-hidden="true" className="blocks">
                      {[1, 2, 3, 4].map((n) => (
                        <i key={n} className={score && n <= score ? 'on' : ''} />
                      ))}
                    </span>
                  </p>
                  {score && <p className="mt-1.5 text-base">{sources[id].clues[c].text}</p>}
                </div>
              );
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}
