// What the pages show about the account. account.ts does the work, and is only loaded by who has one.

/** What people agree to when they log in: the privacy page of this day (`updated` in content/legal.ts). It is kept in their
 *  account together with who said yes, because the law asks the team to show that somebody did. */
export const NOTICE = '2026-12-30';
/** Somebody of 16 or older for themself, or a parent for somebody younger. */
export type Yes = 'self' | 'parent';

export type AccountState = {
  is: 'mine?' | 'saving' | 'saved' | 'offline' | 'full' | 'noRoom' | 'unreadable' | 'ended' | 'closed';
  email: string;
  at: string | null; // when this device and the account last agreed
  waiting: { key: string; here: string; there: string }[]; // unfinished work changed on two devices, with words that tell the versions apart
};

let now: AccountState | null = null; // null: nobody is logged in here
const watching = new Set<() => void>();
export const accountState = () => now;
export const isIn = (state: AccountState | null) => state !== null && state.is !== 'ended' && state.is !== 'closed';
export function setAccountState(next: AccountState | null) {
  now = next;
  watching.forEach((changed) => changed());
}
export function watchAccount(changed: () => void) {
  watching.add(changed);
  return () => void watching.delete(changed);
}
