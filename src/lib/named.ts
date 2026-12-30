import { t } from '#words';

/** A term and its name in the language of the page. On a Vietnamese page the Vietnamese name comes first and the English term second. */
export const named = (term: string, own: string): [string, string] => (t.lang === 'vi' && own ? [own[0]!.toLocaleUpperCase('vi') + own.slice(1), term] : [term, own]);
