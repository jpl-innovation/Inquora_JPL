import { Readable } from '@/components/ui/readable';
import { nameOf, type Opening } from '@/content/lesson-type';
import { t } from '#words';

/** The explanation a reading opens with, and what to keep from it. It looks at its own width: the theory book shows it in a narrow panel. */
export function LeadIn({ title, text, points }: Opening & { title: string }) {
  return (
    <section aria-labelledby="lead-in" className="@container mb-14">
      <h2 id="lead-in" className="section-title">
        {title}
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-x-14 gap-y-8 @4xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid max-w-[66ch] gap-4 text-lg leading-relaxed">
          {text.map((line, i) => (
            <p key={line}>
              <Readable at={nameOf(i)} />
            </p>
          ))}
        </div>
        <div className="panel cut tone-yellow self-start">
          <h3 className="voice-3 text-3xl">{t.leadIn.points}</h3>
          <ul className="mt-4 grid list-disc gap-3 pl-5">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
