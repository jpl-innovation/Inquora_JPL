import { CopyButton } from '@/components/ui/copy-button';
import { t } from '@/i18n/vi';
import { aiPrompt } from '@/lib/ai-prompt';
import type { QuestionDraft } from '@/lib/types';

export function AiGuide({ draft }: { draft: QuestionDraft }) {
  const a = t.ai;
  const prompt = aiPrompt(draft);
  return (
    <section aria-labelledby="ai-guide" className="mt-14 border-t-[1.5px] border-line pt-7">
      <h2 id="ai-guide" lang="en" className="text-2xl">
        {a.title}
      </h2>
      <p className="mt-2 max-w-[66ch]">{a.lead}</p>
      <p className="mt-3 max-w-[66ch]">{a.declare}</p>
      <details className="mt-3">
        <summary className="link">{a.show}</summary>
        <pre tabIndex={0} role="region" aria-label={a.show} className="mt-2 max-h-96 overflow-auto rounded-md border-[1.5px] border-line bg-white p-4 font-body text-base whitespace-pre-wrap">
          {prompt}
        </pre>
      </details>
      <div className="mt-4">
        <CopyButton key={prompt} text={prompt} label={a.copy} done={a.copied} failed={a.failed} />
      </div>
    </section>
  );
}
