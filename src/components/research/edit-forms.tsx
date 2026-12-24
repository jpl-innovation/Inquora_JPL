import { SelfCheck } from '@/components/lesson/self-check';
import type { DraftOf } from '@/components/lesson/use-draft';
import { QuestionBuilder } from '@/components/question-builder/question-builder';
import { Reflection } from '@/components/question-builder/reflection';
import { EvaluationTable } from '@/components/source-detective/evaluation-table';
import { SourceReflection } from '@/components/source-detective/source-reflection';
import { TextArea } from '@/components/ui/text-area';
import { WriteArea } from '@/components/worksheet/write-area';
import { BriefEditor } from '@/components/knowledge-brief/brief-editor';
import { CitationBuilder } from '@/components/citation-clinic/citation-builder';
import { EvidenceWorkspace } from '@/components/evidence-challenge/evidence-workspace';
import { lesson as citation } from '@/content/citation-clinic/lesson';
import { lesson as argument } from '@/content/evidence-challenge/lesson';
import { lesson as brief } from '@/content/knowledge-brief/lesson';
import { rubric } from '@/content/question-builder/lesson';
import { rubric as sourceRubric } from '@/content/source-detective/lesson';
import { t } from '@/i18n/vi';
import type { QuestionDraft, SourceDraft, WorkDraft, WorkKind } from '@/lib/types';

const title = 'section-title mt-16 mb-6';

export function ProfileForm({ draft, update }: DraftOf<QuestionDraft>) {
  return (
    <>
      <TextArea id="first" label={t.edit.firstLabel} rows={2} max={300} className="mt-6 mb-8 max-w-[46rem]" value={draft.firstQuestion} onChange={(firstQuestion) => update({ firstQuestion })} />
      <QuestionBuilder draft={draft} update={update} />
      <h2 className={title}>{t.selfCheck.title}</h2>
      <SelfCheck rubric={rubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
      <h2 className={title}>{t.reflection.title}</h2>
      <Reflection draft={draft} update={update} />
    </>
  );
}

export function SheetForm({ draft, update }: DraftOf<SourceDraft>) {
  return (
    <>
      <TextArea id="first-stop" label={t.sourceIntro.firstLabel} rows={2} max={300} className="mt-6 mb-10 max-w-[46rem]" value={draft.firstStop} onChange={(firstStop) => update({ firstStop })} />
      <EvaluationTable draft={draft} update={update} />
      <h2 className={title}>{t.sourceTitles['self-assessment']}</h2>
      <SelfCheck rubric={sourceRubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
      <h2 className={title}>{t.sourceTitles.reflection}</h2>
      <SourceReflection draft={draft} update={update} />
    </>
  );
}

const lessons = {
  'evidence-argument': { content: argument, Tool: EvidenceWorkspace },
  'citation-record': { content: citation, Tool: CitationBuilder },
  'knowledge-brief': { content: brief, Tool: BriefEditor },
};
/** Lessons 3 to 5. A project is edited in its own pathway. */
export function WorkForm({ kind, ...props }: DraftOf<WorkDraft> & { kind: Exclude<WorkKind, 'research-project'> }) {
  const { draft, update } = props;
  const { content, Tool } = lessons[kind];
  return (
    <>
      <WriteArea {...props} id="first" ask={content.first} rows={2} max={300} className="mt-6 mb-12 max-w-[46rem]" />
      <Tool {...props} />
      <h2 className={title}>{content.titles['self-assessment']}</h2>
      <SelfCheck rubric={content.rubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
      <h2 className={title}>{content.titles.reflection}</h2>
      <div className="grid max-w-[46rem] grid-cols-1 gap-7">
        <TextArea id="reflection" {...content.reflection} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
        <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
      </div>
    </>
  );
}
