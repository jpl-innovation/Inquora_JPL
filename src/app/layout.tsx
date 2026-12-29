import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Bricolage_Grotesque } from 'next/font/google';
import { AccountNotice } from '@/components/settings/account-notice';
import { Opening } from '@/components/start/opening';
import { Ink } from '@/components/ui/ink';
import { Look } from '@/components/ui/look';
import { Touch } from '@/components/ui/touch';
import { Permission } from '@/components/ui/permission';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteNav } from '@/components/ui/site-nav';
import { Pages } from '@/components/ui/turn';
import { Waiting } from '@/components/ui/waiting';
import { t } from '#words';
import { languageScript, twoLanguages } from '@/lib/language';
import { openingScript } from '@/lib/start';
import { themeScript } from '@/lib/theme';
import './globals.css';

const heading = Bricolage_Grotesque({ subsets: ['latin', 'vietnamese'], axes: ['opsz', 'wdth'], variable: '--font-bricolage' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '600'], variable: '--font-viet' });

export const metadata: Metadata = {
  title: { default: t.site.title, template: `%s | ${t.site.name}` },
  description: t.site.description,
  // What a chat shows with a link. Without a picture of our own it takes the first one on the page: the JPL logo in the footer.
  openGraph: { type: 'website', siteName: t.site.name, locale: t.lang === 'vi' ? 'vi_VN' : 'en_US', images: [{ url: 'https://inquoralearning.org/share.png', width: 1200, height: 630, alt: t.site.name }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f9f8' }, { media: '(prefers-color-scheme: dark)', color: '#101a17' }] };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={t.lang} data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${languageScript}${themeScript};${openingScript}` }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <Opening />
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
        <SiteFooter />
        <AccountNotice />
        <Permission />
        <Waiting />
        <Ink />
        <Look />
        <Touch />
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
