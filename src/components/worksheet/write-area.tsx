import type { ReactNode } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { TextArea } from '@/components/ui/text-area';
import type { WorkDraft } from '@/lib/types';
import { write } from './reading';

type Props = DraftOf<WorkDraft> & { id: string; ask: { label: string; hint?: string; tips?: readonly string[] }; rows?: number; max?: number; className?: string; children?: ReactNode };

/** One written answer of a worksheet. Its id is also the name it is kept under. */
export function WriteArea({ id, ask, rows, max, className, children, ...props }: Props) {
  return (
    <div className={className}>
      <TextArea id={id} {...ask} rows={rows} max={max} value={props.draft.texts[id] ?? ''} onChange={write(props, id)} />
      {children}
    </div>
  );
}

/** A part of a tool, with its title and one line on what to do. */
export function Part({ id, title, text, first, children }: { id: string; title: string; text?: string; first?: boolean; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className={first ? '' : 'mt-16'}>
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      {text && <p className="mt-3 max-w-[66ch]">{text}</p>}
      {children}
    </section>
  );
}
