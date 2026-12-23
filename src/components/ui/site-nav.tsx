'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { t } from '@/i18n/vi';
import { Glide } from './glide';

const pages = [
  { href: '/home/', name: t.nav.home, also: '/milestones/' },
  { href: '/community/', name: t.nav.community },
  { href: '/simulation/', name: t.nav.simulation },
  { href: '/my-research/', name: t.nav.myResearch },
];

export function SiteNav() {
  const path = `${usePathname()}/`.replace('//', '/');
  const place = pages.findIndex(({ href, also }) => path.startsWith(href) || (also !== undefined && path.startsWith(also)));
  return (
    <header className="no-print">
      <div className="page flex flex-wrap items-center justify-between gap-x-10 pt-2">
        <Link href="/" lang="en" translate="no" transitionTypes={['back']} className="brand flex min-h-11 items-center font-head text-[1.9rem] font-extrabold [font-stretch:75%]">
          {t.site.name}
        </Link>
        <nav aria-label={t.nav.label} className="glides max-sm:w-full">
          <ul className="flex justify-between gap-x-2 sm:gap-x-8" lang="en">
            {pages.map(({ href, name }, i) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? 'page' : undefined}
                  transitionTypes={i < place ? ['back'] : undefined}
                  className="flex min-h-11 items-center text-[clamp(0.8125rem,4.1vw,0.9375rem)] whitespace-nowrap sm:text-base"
                >
                  <span className={i === place ? 'here font-semibold' : ''}>{name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Glide at=".here" now={place} line={3} follow="span" />
        </nav>
      </div>
    </header>
  );
}
