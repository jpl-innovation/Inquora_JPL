import type { ReadBlock } from '@/lib/missions/type';
import { PaperParts } from './paper';
import { Rich } from './rich';

/** Something to read before answering. */
export function ReadTask({ block: { title, source, text, rows, table, paper, board } }: { block: ReadBlock }) {
  return (
    <div className={board ? 'panel cut tone-ink' : 'page-sheet'}>
      {title && <h2 className={board ? 'font-body text-base font-normal' : 'voice-3 text-2xl leading-tight'}>{title}</h2>}
      {text?.map((line) => (
        <p key={line} className={board ? 'voice-3 mt-1 font-head text-[clamp(1.5rem,1.2rem+1.4vw,2.3rem)] leading-[1.18]' : 'mt-2 max-w-[70ch] first:mt-0'}>
          <Rich text={line} />
        </p>
      ))}
      {rows && (
        <dl className="fact-rows">
          {rows.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <Rich text={value} />
              </dd>
            </div>
          ))}
        </dl>
      )}
      {table && (
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label={table.caption}>
          <table className="numbers">
            <caption className="mb-1 text-start font-semibold">{table.caption}</caption>
            <thead>
              <tr>
                {table.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i ? (
                      <td key={i}>{cell}</td>
                    ) : (
                      <th key={i} scope="row">
                        {cell}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {paper && <PaperParts show={paper} level={title ? 3 : 2} />}
      {source && <p className="mt-3 text-base opacity-85">{source}</p>}
    </div>
  );
}
