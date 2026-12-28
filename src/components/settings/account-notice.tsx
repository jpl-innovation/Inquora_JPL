'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import { t } from '#words';
import { accountState, watchAccount } from '@/lib/account-state';
import { readLink } from '@/lib/storage';

/** Opens the account of who is logged in here, and says on every page when something needs them. Nobody else loads any of it. */
export function AccountNotice() {
  const a = t.account;
  const state = useSyncExternalStore(watchAccount, accountState, () => null);
  const path = usePathname();
  useEffect(() => {
    if (readLink()?.signedIn && !accountState()) void import('@/lib/account').then(({ resume }) => resume(), () => {}); // without a connection: at the next page
  }, [path]);
  const words = !state || path === '/settings/' ? null : state.waiting.length ? `${a.twoTitle}. ${a.twoText}` : ['ended', 'full', 'noRoom', 'unreadable'].includes(state.is) ? a.is[state.is] : null;
  if (!words) return null;
  return (
    <div role="status" className="rises no-print sticky bottom-[var(--bar,0px)] z-10 border-t-[3px] border-coral bg-sheet">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3">
        <p className="max-w-[70ch] flex-1 basis-80 text-base">{words}</p>
        <Link href="/settings/#account" className="btn btn-quiet">
          {a.notice}
        </Link>
      </div>
    </div>
  );
}
