import type { WorkDraft } from '../types.ts';

/* How answers are kept in a WorkDraft: `picks[id]` is the choice now, `picks['chk:id']` the choice when it was last checked, and
   `picks['1st:id']` the choice the first time it was checked. Changing a choice makes it unchecked again without losing anything. */
export const valueOf = (draft: WorkDraft, id: string) => draft.picks[id] ?? '';
export const lastChecked = (draft: WorkDraft, id: string) => draft.picks[`chk:${id}`] ?? '';
export const firstChecked = (draft: WorkDraft, id: string) => draft.picks[`1st:${id}`] ?? '';
export const wasChecked = (draft: WorkDraft, id: string) => `chk:${id}` in draft.picks;
/** The answer on the screen is the one that was checked. */
export const isFresh = (draft: WorkDraft, id: string, now = valueOf(draft, id)) => wasChecked(draft, id) && lastChecked(draft, id) === now;
/** What changes in the draft when an answer is checked. Use one `update` for it: two in a row would lose the first. */
export const checkNow = (draft: WorkDraft, id: string, now = valueOf(draft, id)): Pick<WorkDraft, 'picks'> => ({
  picks: { ...draft.picks, [`chk:${id}`]: now, ...(`1st:${id}` in draft.picks ? {} : { [`1st:${id}`]: now }) },
});
