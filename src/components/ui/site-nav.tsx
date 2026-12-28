'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { t } from '#words';
import { watchAccount } from '@/lib/account-state';
import { readLink } from '@/lib/storage';
import { Glide } from './glide';
import { LanguageSwitch } from './language-switch';
import { Logo } from './logo';
import { ThemeSwitch } from './theme-switch';

const pages = [
  { href: '/home/', name: t.nav.home, also: '/milestones/' },
  { href: '/community/', name: t.nav.community },
  { href: '/simulation/', name: t.nav.simulation },
  { href: '/my-research/', name: t.nav.myResearch },
];

/** The way to the account. The top of a phone has no room for it: there it is a plain link on the front page. */
export function AccountLink({ plain }: { plain?: boolean }) {
  const isIn = useSyncExternalStore(watchAccount, () => readLink()?.signedIn === true, () => false);
  if (plain) {
    return (
      <Link href="/settings/#account" className="link text-ink sm:hidden">
        {isIn ? t.settings.accountTitle : t.account.enter}
      </Link>
    );
  }
  return (
    <Link href="/settings/#account" className="btn enter max-sm:hidden">
      <span className={isIn ? 'invisible' : ''}>{t.account.enter}</span>
      <span className={isIn ? '' : 'invisible'}>{t.settings.accountTitle}</span>
    </Link>
  );
}

/** On the way down the menu leaves with the page. On the way up it slides back in, wherever the page is (styles/header.css). */
function useReturn() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const menu = ref.current!;
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const place = () => Math.min(window.scrollY, root.scrollHeight - window.innerHeight); // some phones bounce past the end
    const top = () => menu.getBoundingClientRect().top;
    let turned = place(); // where the page last turned round
    let slide: Animation | undefined;

    /** From where it is seen now, also halfway through a slide, to the top of the screen or out of it. */
    const show = (on: boolean) => {
      const from = top();
      slide?.cancel();
      menu.toggleAttribute('data-shown', on);
      if (calm.matches) return;
      slide = menu.animate(
        { translate: [`0 ${from - top()}px`, '0 0'] },
        { duration: on ? 450 : 350, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }, // --ease-slide
      );
    };
    const follow = () => {
      if (top() > 1) { // the page turned back while the menu was leaving: it must not hang below the edge
        slide?.cancel();
        menu.setAttribute('data-shown', '');
      }
      const y = place();
      const on = menu.hasAttribute('data-shown');
      const back = on ? y - turned : turned - y;
      if (y <= 0) menu.removeAttribute('data-shown'); // the same place
      else if (back > 8 && !(on && menu.querySelector(':focus-visible'))) show(!on);
      else if (back > 0) return; // a finger that trembles, or the keyboard is in the menu
      turned = y;
    };
    window.addEventListener('scroll', follow, { passive: true });
    const sized = new ResizeObserver((changed) => {
      turned = place(); // the page moved, but nobody scrolled
      if (changed.some(({ target }) => target === menu)) root.style.setProperty('--high', `${Math.ceil(menu.getBoundingClientRect().height)}px`);
    });
    sized.observe(document.body);
    sized.observe(menu);
    return () => {
      window.removeEventListener('scroll', follow);
      sized.disconnect();
    };
  }, []);
  return ref;
}

export function SiteNav() {
  const menu = useReturn();
  const path = `${usePathname()}/`.replace('//', '/');
  const place = pages.findIndex(({ href, also }) => path.startsWith(href) || (also !== undefined && path.startsWith(also)));
  return (
    <header ref={menu} className="no-print">
      <div className="page flex flex-wrap items-center gap-x-10 pt-2 sm:gap-x-6 xl:gap-x-10">
        <Link href="/" lang="en" translate="no" transitionTypes={['back']} className="brand flex mr-auto min-h-11 items-center font-head text-[1.9rem] font-extrabold [font-stretch:75%]">
          <Logo className="mr-2 size-8" />
          {t.site.name}
        </Link>
        <nav aria-label={t.nav.label} className="glides max-lg:order-last max-lg:w-full">
          <ul className="flex flex-wrap gap-x-2 max-sm:justify-between sm:gap-x-8" lang="en">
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
        <div className="tools">
          <AccountLink />
          <LanguageSwitch />
          <ThemeSwitch />
          <Link href="/settings/" aria-label={t.settings.title} title={t.settings.title} aria-current={path === '/settings/' ? 'page' : undefined} className="icon-button sliders">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" stroke="currentColor" strokeWidth="2.4">
              <path d="M1.5 7.5h21M1.5 16.5h21" />
              <circle className="slide" cx="8" cy="7.5" r="3.4" />
              <circle className="slide back" cx="16" cy="16.5" r="3.4" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
