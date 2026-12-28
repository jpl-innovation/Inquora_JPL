// What the pages show about the account. account.ts does the work, and is only loaded by who has one.

/** Who can log in: only our team for now, through the test link /settings/?login=team. To open it for everyone, say true here
 *  and in isOpen() of firebase/firestore.rules, in that order: first the rules, then this. See firebase/README.md. */
export const LOGIN_OPEN = false;

export type AccountState = {
  is: 'mine?' | 'saving' | 'saved' | 'offline' | 'full' | 'noRoom' | 'unreadable' | 'ended' | 'closed';
  email: string;
  at: string | null; // when this device and the account last agreed
  waiting: { key: string; here: string; there: string }[]; // unfinished work changed on two devices, with words that tell the versions apart
};

let now: AccountState | null = null; // null: nobody is logged in here
const watching = new Set<() => void>();
export const accountState = () => now;
export function setAccountState(next: AccountState | null) {
  now = next;
  watching.forEach((changed) => changed());
}
export function watchAccount(changed: () => void) {
  watching.add(changed);
  return () => void watching.delete(changed);
}
