import type { DraftOf } from '@/components/lesson/use-draft';
import { TextArea } from '@/components/ui/text-area';
import { sources } from '@/content/source-detective/sources';
import { t } from '@/i18n/vi';
import type { SourceDraft } from '@/lib/types';

/** Where the student used to look, beside what they chose today, then what changes next time. */
export function SourceReflection({ draft, update }: DraftOf<SourceDraft>) {
  const r = t.sourceReflection;
  const first = draft.firstStop.trim();
  const now = draft.chosen && sources[draft.chosen].title;
  return (
    <>
      <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="panel cut tone-mint">
          <dt>{r.first}</dt>
          <dd className={first ? 'voice-0 mt-2 font-head text-4xl leading-tight' : ''}>{first || r.noFirst}</dd>
        </div>
        <div className="panel cut tone-yellow">
          <dt>{r.now}</dt>
          <dd className={now ? 'voice-3 mt-2 font-head text-4xl leading-[1.12]' : ''}>{now || r.noNow}</dd>
        </div>
      </dl>
      <div className="mt-10 grid max-w-[46rem] grid-cols-1 gap-7">
        <TextArea id="reflection" {...r.next} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
        <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
      </div>
    </>
  );
}
