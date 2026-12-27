import { rubric } from '#content/question-builder/lesson';
import { t } from '#words';
import { isFull } from './path.ts';
import type { InquiryProfile, QuestionCriterion, QuestionDraft, SavedOutput, Slot } from './types.ts';

export const criteria = Object.keys(rubric) as QuestionCriterion[];
export type Missing = 'path' | 'population' | 'context' | 'issue' | 'question' | 'scores' | 'reflection';

/** What a draft still needs. The standalone exercise does not ask for scores or a reflection. */
export function missing(draft: QuestionDraft, madeIn: Slot): Missing[] {
  const gaps: Missing[] = [];
  if (!isFull(draft.path)) gaps.push('path');
  for (const key of ['population', 'context', 'issue', 'question'] as const) if (!draft[key].trim()) gaps.push(key);
  if (madeIn === 'lesson') {
    if (criteria.some((c) => !draft.scores[c])) gaps.push('scores');
    if (!draft.reflection.trim()) gaps.push('reflection');
  }
  return gaps;
}

// Phones on plain http (testing over Wi-Fi) have no randomUUID.
export const newId = () => crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
/** The part every saved record has. Saving again keeps the number, the first date and where it was made. */
export function stamp(madeIn: Slot, before: SavedOutput | null) {
  const now = new Date().toISOString();
  return { id: before?.id ?? newId(), createdAt: before?.createdAt ?? now, updatedAt: now, madeIn: before?.madeIn ?? madeIn };
}

export function toProfile(draft: QuestionDraft, madeIn: Slot, before: InquiryProfile | null): InquiryProfile {
  if (!isFull(draft.path)) throw new Error('toProfile needs a finished path; call missing() first');
  const { lang, firstQuestion, path, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed } = draft;
  return {
    ...stamp(madeIn, before), kind: 'inquiry-profile',
    lang, firstQuestion, path, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed,
  };
}

export const toDraftAgain = (record: InquiryProfile): QuestionDraft => ({ ...record, reviewAgain: false });

/** True when everything in the draft is already in the saved record. */
export function isSaved(draft: QuestionDraft, record: InquiryProfile): boolean {
  const pick = ({ lang, firstQuestion, path, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed }: QuestionDraft | InquiryProfile) =>
    JSON.stringify([lang, firstQuestion, path, population, context, issue, question, checks, criteria.map((c) => scores[c]), reflection, usefulTo, helpUsed]);
  return pick(draft) === pick(record);
}

export const showDate = (iso: string) => new Intl.DateTimeFormat(t.locale, { dateStyle: 'long' }).format(new Date(iso));
export const showPath = (path: InquiryProfile['path']) => path.map((c) => (t.lang === 'en' || c.name.en === c.name.vi ? c.name.en : `${c.name.en} (${c.name.vi})`));

/** The rows of a profile, shared by the page, the printout and the copied text. */
export function profileRows(p: InquiryProfile): Row[] {
  const l = t.profile;
  const scores = criteria.filter((c) => p.scores[c]).map((c) => `${rubric[c].name}: ${p.scores[c]}/4`);
  return [
    { label: l.path, text: showPath(p.path).join(' > ') },
    { label: l.population, text: p.population },
    { label: l.context, text: p.context },
    { label: l.issue, text: p.issue },
    { label: l.scores, text: scores.join('\n'), own: true },
    { label: l.reflection, text: p.reflection, own: true },
    { label: l.usefulTo, text: p.usefulTo },
    { label: l.helpUsed, text: p.helpUsed, own: true },
  ].filter((row) => row.text.trim());
}

/** `own` is what a friend never gets to read: scores, reflection, who helped. */
export type Row = { label: string; text: string; own?: boolean };
export function profileText(p: InquiryProfile): string {
  const l = t.profile;
  return [
    `${l.heading} (INQUORA), ${showDate(p.updatedAt)}`,
    p.firstQuestion.trim() && `${l.first}\n${p.firstQuestion}`,
    `${l.now}\n${p.question}`,
    ...profileRows(p).map((row) => `${row.label}\n${row.text}`),
  ]
    .filter(Boolean)
    .join('\n\n');
}
