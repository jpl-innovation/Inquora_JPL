import { numbered, type Opening, type Row } from '@/content/lesson-type';
import { Cornell } from './cornell';

export const openingRows = ({ parts }: Opening): Row[] => parts.map((part, i) => ({ ...part, id: `part-${i}`, title: numbered(i, part.title) }));

/** The explanation a reading opens with, in numbered parts. */
export const LeadIn = ({ opening }: { opening: Opening }) => (
  <section aria-labelledby="lead-in" className="reading-part">
    <h2 id="lead-in" className="section-title">
      {opening.title}
    </h2>
    <p className="mt-3 max-w-[66ch] text-lg">{opening.lead}</p>
    <Cornell rows={openingRows(opening)} />
  </section>
);
