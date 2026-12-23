import type { Tone } from '@/components/art/cover';
import type { SourceId } from '@/lib/types';

/** Each source keeps its own colour everywhere. */
export const toneOfSource: Record<SourceId, Tone> = { journal: 'sky', report: 'green', website: 'coral', book: 'yellow', news: 'ink' };
