import { reference, spaceBefore, type Ref } from '@/lib/citation';

/** One line of a reference list, with the parts APA wants in italics. */
export function RefLine({ item }: { item: Ref }) {
  const bits = reference(item);
  return (
    <p className="ref-line">
      {bits.map((bit, i) => (
        <span key={i}>
          {spaceBefore(bits, i) && ' '}
          {bit.italic ? <i>{bit.text}</i> : bit.text}
        </span>
      ))}
    </p>
  );
}
