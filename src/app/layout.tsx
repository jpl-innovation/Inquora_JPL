import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Bricolage_Grotesque } from 'next/font/google';
import { Ink } from '@/components/ui/ink';
import { SiteNav } from '@/components/ui/site-nav';
import { Pages } from '@/components/ui/turn';
import { t } from '@/i18n/vi';
import './globals.css';

const heading = Bricolage_Grotesque({ subsets: ['latin', 'vietnamese'], axes: ['opsz', 'wdth'], variable: '--font-bricolage' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '600'], variable: '--font-viet' });

export const metadata: Metadata = {
  title: { default: t.site.title, template: `%s | ${t.site.name}` },
  description: t.site.description,
};
export const viewport: Viewport = { themeColor: '#f7f9f8' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`}>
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
        <footer className="tone-ink no-print bg-ink text-white">
          <div className="page py-8">
            <p lang="en" translate="no" aria-hidden="true" className="wordmark">
              {t.site.name}
            </p>
            <p>{t.site.meaning}</p>
          </div>
        </footer>
        <Ink />
      </body>
    </html>
  );
}
