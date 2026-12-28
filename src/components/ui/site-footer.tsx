import Link from 'next/link';
import jpl from '@/assets/jpl-innovation.webp';
import { legal, type LegalId } from '#content/legal';
import { milestones } from '#content/milestones';
import { t } from '#words';
import { ReportLink } from '@/components/report/report-link';
import { looks } from './shelf';

const pages = [
  { href: '/home/', name: t.nav.home },
  { href: '/community/', name: t.nav.community },
  { href: '/simulation/', name: t.nav.simulation },
  { href: '/my-research/', name: t.nav.myResearch },
];

/** The end of every page: the five notebooks stand on the shelf, and who made this. */
export function SiteFooter() {
  const f = t.footer;
  return (
    <footer className="site-footer tone-ink no-print">
      <div className="page footer-in">
        <p lang="en" translate="no" aria-hidden="true" className="wordmark">
          {t.site.name}
        </p>
        <div className="footer-say">
          <p className="max-w-[34ch] text-lg">{t.site.meaning}</p>
          <nav aria-label={f.pages}>
            <ul lang="en" className="footer-pages">
              {pages.map(({ href, name }) => (
                <li key={href}>
                  <Link prefetch={false} href={href} className="link">
                    {name}
                  </Link>
                </li>
              ))}
              <li lang={t.lang}>
                <Link prefetch={false} href="/words/" className="link">
                  {t.wordList.title}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <nav aria-label={f.lessons} className="spines-in">
          <ul lang="en" className="spines">
            {milestones.map(({ slug, title }) => (
              <li key={slug}>
                <Link prefetch={false} href={`/milestones/${slug}/`} className={`spine tone-${looks[slug]!.tone === 'ink' ? 'mint' : looks[slug]!.tone}`}>
                  <span>{title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="footer-end">
        <div className="page">
          <p className="footer-made">
            {/* eslint-disable-next-line @next/next/no-img-element -- a plain static file, there is no image server */}
            <img src={jpl.src} alt="JPL Innovation" width={jpl.width} height={jpl.height} loading="lazy" decoding="async" />
            <span>{f.made}</span>
          </p>
          <nav aria-label={f.rules}>
            <ul className="footer-rules">
              {(Object.keys(legal) as LegalId[]).map((id) => (
                <li key={id}>
                  <Link prefetch={false} href={`/${id}/`} className="link">
                    {legal[id].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/settings/#keep" className="link">
                  {f.keep}
                </Link>
              </li>
              <li>
                <ReportLink />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
