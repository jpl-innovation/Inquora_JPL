import type { ReactNode } from 'react';

/** What the student tries right after the reading, on the same page. */
export const Quiz = ({ title, children }: { title: string; children: ReactNode }) => (
  <section aria-labelledby="quiz" className="mt-16">
    <h2 id="quiz" className="section-title mb-4">
      {title}
    </h2>
    {children}
  </section>
);
