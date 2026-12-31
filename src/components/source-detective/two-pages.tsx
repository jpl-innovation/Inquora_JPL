import type { ReactNode } from 'react';
import { credibility, type Credibility } from '#content/source-detective/lesson';
import { t } from '#words';
import { named } from '@/lib/named';

/** The number of a clue, on the page and in the list beside it. */
const Pin = ({ of }: { of: Credibility }) => <span className="pin">{credibility.findIndex(({ id }) => id === of) + 1}</span>;

/** A drawn browser window. Nothing in it can be pressed: it is a picture of a page, with words that can be read out and translated. */
const Browser = ({ look, tab, address, children }: { look: 'shop' | 'school'; tab: string; address: string; children: ReactNode }) => (
  <div className={`browser ${look}`}>
    <div className="browser-top" aria-hidden="true">
      <span className="browser-tab">{tab}</span>
    </div>
    <p className="browser-bar">
      <svg viewBox="0 0 60 20" width="60" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4 3 10l6 6M3 10h12M29 4l6 6-6 6M35 10H23M57 7a7 7 0 1 0 1 5M58 3v5h-5" />
      </svg>
      <span className="browser-address">{address}</span>
    </p>
    <div className="browser-page">{children}</div>
  </div>
);

const Night = () => (
  <svg viewBox="0 0 640 300" aria-hidden="true" preserveAspectRatio="xMidYMax slice" className="site-night">
    <path fill="#1c2350" d="M0 0h640v300H0z" />
    <path fill="#2b3575" d="M392 26h196v150H392z" />
    <path fill="#ffe9a8" d="M548 62a34 34 0 1 1-40-33 27 27 0 0 0 40 33Z" />
    <path fill="#fff" d="M420 54h4v4h-4zM566 120h4v4h-4zM470 44h3v3h-3zM430 134h3v3h-3z" />
    <path fill="#12183c" d="M392 26h196v150H392zm8 8v63h86V34zm94 0v63h86V34zm-94 71v63h86v-63zm94 0v63h86v-63z" />
    <path fill="#3f2f6b" d="M0 262h640v38H0z" />
    <path fill="#8a5a3c" d="M286 158h20v116h-20zM606 196h18v78h-18z" />
    <path fill="#f4f1ff" d="M306 214h302v34H306z" />
    <path fill="#fff" d="M314 188h78a12 12 0 0 1 12 12v16h-98v-20a8 8 0 0 1 8-8Z" />
    <path fill="#e8604c" d="M396 206c60-22 140-18 212 4v46H396z" />
    <path fill="#f4b9ae" d="M396 206c10-4 22-7 34-9v59h-34z" />
    <path fill="#ffd54a" opacity=".28" d="M168 118h84l66 146H102z" />
    <path fill="#ffd54a" d="M184 78h52l22 48h-96z" />
    <path fill="#b98a2f" d="M206 126h8v76h-8zM186 202h48v8h-48z" />
    <path fill="#8a5a3c" d="M150 210h120v12H150zM160 222h10v44h-10zM250 222h10v44h-10z" />
  </svg>
);

const Lamp = () => (
  <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true" className="site-lamp">
    <path fill="#fff3c9" d="M0 0h120v120H0z" />
    <path fill="#ffc72e" d="M44 22h32l18 40H26z" />
    <path fill="#8a6420" d="M57 62h6v34h-6zM40 96h40v7H40z" />
  </svg>
);

function Shop() {
  const s = t.sourceCase.shiny;
  return (
    <Browser look="shop" tab={s.name} address={s.site}>
      <p className="site-top">
        <strong className="site-name">{s.name}</strong>
        <span className="site-menu">{s.menu}</span>
      </p>
      <div className="site-hero">
        <Night />
        <h4>{s.title}</h4>
      </div>
      <div className="site-text">
        <p className="site-by">
          <Pin of="author" /> {s.by}
        </p>
        <p className="site-claim">
          <Pin of="evidence" /> {s.claim}
        </p>
        <div className="site-product">
          <Lamp />
          <p>
            <strong>{s.product}</strong>
            <span className="site-price">{s.price}</span>
          </p>
          <p className="site-buy">
            <Pin of="bias" /> <span>{s.buy}</span>
          </p>
        </div>
      </div>
      <p className="site-foot">
        <Pin of="publication" /> {s.foot}
      </p>
    </Browser>
  );
}

function School() {
  const s = t.sourceCase.plain;
  const most = Math.max(...s.bars.map(([, n]) => n));
  return (
    <Browser look="school" tab={s.name} address={s.site}>
      <p className="site-top">
        <span>
          <Pin of="publication" /> <strong className="site-name">{s.name}</strong>
        </span>
        <span className="site-menu">{s.menu}</span>
      </p>
      <div className="site-text">
        <h4>{s.title}</h4>
        <p className="site-by">
          <Pin of="author" /> {s.by}
        </p>
        <p>
          <Pin of="evidence" /> {s.chart}
        </p>
        <table className="site-chart">
          <caption className="sr-only">{s.chart}</caption>
          <tbody>
            {s.bars.map(([when, n]) => (
              <tr key={when}>
                <th scope="row">{when}</th>
                <td>
                  <span aria-hidden="true" style={{ width: `${(n / most) * 78}%` }} />
                  {n}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="site-file">{s.form}</p>
        <p>
          <Pin of="bias" /> {s.limit}
        </p>
      </div>
    </Browser>
  );
}

/** A handsome page and a plain one, drawn as they would look, and what the four checks find on each. */
export function TwoPages() {
  const c = t.sourceCase;
  return (
    <div className="worked">
      <h3 className="voice-3 text-3xl leading-tight">{c.title}</h3>
      <p className="mt-2 max-w-[66ch]">{c.lead}</p>
      {([['shiny', Shop], ['plain', School]] as const).map(([page, Page]) => (
        <article key={page} aria-label={c[page].site} className="site">
          <Page />
          <ol className="site-clues">
            {credibility.map((x) => (
              <li key={x.id}>
                <Pin of={x.id} />
                <div>
                  <p>
                    <span className="font-semibold">{named(x.name, x.vi)[0]}</span> ({named(x.name, x.vi)[1]})
                  </p>
                  <p>{x[page]}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      ))}
      <p className="mt-8 max-w-[60ch] text-xl font-semibold">{c.turn}</p>
    </div>
  );
}
