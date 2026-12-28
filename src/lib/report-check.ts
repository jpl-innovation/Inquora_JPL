import { causeWord } from './hints.ts';
import { sections, type Section } from './project.ts';
import type { WorkDraft } from './types.ts';

export type RemarkKind = 'empty' | 'longTitle' | 'longAbstract' | 'noCitation' | 'noQuestion' | 'noNumber' | 'cause' | 'noStudies' | 'short' | 'strong' | 'noList';
export type Remark = { section: Section; kind: RemarkKind; word: string };

const count = (text: string) => text.split(/\s+/).filter(Boolean).length;
const YEAR = /(?<!\d)(1[89]|20)\d\d(?!\d)/; // a year is what every way of citing has in common
const CITED = /\([^()]*(?<!\d)(1[89]|20)\d\d[a-z]?\s*\)/; // outside the literature a year alone may be just a date
const EARLIER = /nghiên cứu (trước|khác)|previous|earlier (stud|research)|other studies|et al/iu;
const STRONG = /(?<!(không|chưa)( thể)? |\bnot |n[’']t )(?<!\p{L})(chứng minh|prove[sdn]?)(?!\p{L})/iu;

/** Fixed things to look at again in a report. They point at a place; they never score. */
export function reportRemarks(draft: WorkDraft): Remark[] {
  const found: Remark[] = [];
  for (const section of sections) {
    const text = draft.texts[`r:${section}`]?.normalize('NFC').trim() ?? '';
    const say = (kind: RemarkKind, word = '') => found.push({ section, kind, word });
    const words = count(text);
    const cited = YEAR.test(draft.texts['r:literature'] ?? '') || (['introduction', 'methodology', 'discussion'] as const).some((id) => CITED.test(draft.texts[`r:${id}`] ?? ''));
    if (!text) say(section === 'references' && cited ? 'noList' : 'empty');
    else if (section === 'title' && words > 20) say('longTitle', String(words));
    else if (section === 'abstract' && words > 250) say('longAbstract', String(words));
    else if (section === 'literature' && !YEAR.test(text)) say('noCitation');
    else if (section === 'objectives' && !text.includes('?')) say('noQuestion');
    else if (section === 'results') {
      const cause = causeWord(text);
      if (!/\d/.test(text)) say('noNumber');
      if (cause) say('cause', cause);
    } else if (section === 'discussion' && !YEAR.test(text) && !EARLIER.test(text)) say('noStudies');
    else if (section === 'limitations' && words < 10) say('short', String(words));
    else if (section === 'conclusion') {
      const strong = text.match(STRONG)?.[0];
      if (strong) say('strong', strong);
    }
  }
  return found;
}
