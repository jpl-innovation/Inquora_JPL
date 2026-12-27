import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Bricolage_Grotesque } from 'next/font/google';
import Link from 'next/link';
import { Ink } from '@/components/ui/ink';
import { SiteNav } from '@/components/ui/site-nav';
import { Pages } from '@/components/ui/turn';
import { t } from '#words';
import { languageScript, twoLanguages } from '@/lib/language';
import { themeScript } from '@/lib/theme';
import './globals.css';

const heading = Bricolage_Grotesque({ subsets: ['latin', 'vietnamese'], axes: ['opsz', 'wdth'], variable: '--font-bricolage' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '600'], variable: '--font-viet' });

export const metadata: Metadata = {
  title: { default: t.site.title, template: `%s | ${t.site.name}` },
  description: t.site.description,
};
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f9f8' }, { media: '(prefers-color-scheme: dark)', color: '#101a17' }] };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={t.lang} data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript + themeScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="btn no-print absolute top-2 left-2 z-20 not-focus:sr-only">
          {t.site.skip}
        </a>
        <SiteNav />
        <main id="main" tabIndex={-1} className="flex-1">
          <noscript>
            <p className="page py-6 font-semibold">{t.site.noScript}</p>
          </noscript>
          <Pages>{children}</Pages>
        </main>
        <footer className="tone-ink no-print bg-(--tone) text-white">
          <div className="page py-8">
            <p lang="en" translate="no" aria-hidden="true" className="wordmark">
              {t.site.name}
            </p>
            <p>{t.site.meaning}</p>
            <Link href="/settings/" className="footer-link">
              {t.settings.title}
            </Link>
          </div>
        </footer>
        <Ink />
        {/* The blackboard duster, seen only while the language changes (styles/motion.css). Last on the page, so the head waits for it. */}
        {twoLanguages && (
          <div id="page-end" aria-hidden="true" className="duster">
            <svg viewBox="0 0 80 240" width="80" height="240">
              <g fill="#fff" stroke="#14231f" strokeWidth="3">
                <circle cx="21" cy="22" r="14" />
                <circle cx="49" cy="22" r="14" />
              </g>
              <g fill="#e0a100">
                <circle cx="26" cy="21" r="6.5" />
                <circle cx="54" cy="21" r="6.5" />
              </g>
              <g stroke="#14231f" strokeWidth="3">
                <rect x="58" y="40" width="18" height="184" rx="6" fill="#46534f" />
                <rect x="6" y="30" width="54" height="204" rx="12" fill="#c98a4b" />
              </g>
              <rect x="23" y="78" width="20" height="108" rx="10" fill="#a86c34" />
            </svg>
          </div>
        )}
      </body>
    </html>
  );
}
