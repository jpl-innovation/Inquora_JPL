import Link from 'next/link';
import { legal, others, updated, type LegalId, type Line } from '#content/legal';
import { Band } from './band';

const FOLDER = process.env.SITE_FOLDER ?? '';

function Words({ line }: { line: Line }) {
  if (typeof line === 'string') return line;
  const [before, label, href, after] = line;
  return (
    <>
      {before}
      {/^\/.*\/$/.test(href) ? (
        <Link href={href} className="link inline">
          {label}
        </Link>
      ) : (
        <a href={href.startsWith('/') ? FOLDER + href : href} className="link inline" {...(!href.startsWith('mailto:') && { target: '_blank', rel: 'noreferrer' })}>
          {label}
        </a>
      )}
      {after}
    </>
  );
}

/** Privacy, terms, and copyright: what the site promises and whose work it uses (content/legal.ts). */
export function Legal({ id }: { id: LegalId }) {
  const { title, lead, parts } = legal[id];
  return (
    <>
      <Band tone="mint">
        <h1>{title}</h1>
        <p className="band-lead">{lead}</p>
      </Band>
      <div className="page legal pt-10 pb-20">
        <p className="text-soft">{updated}</p>
        {parts.map((part) => (
          <section key={part.title}>
            <h2>{part.title}</h2>
            <div>
              {part.lines.map((line) => (
                <p key={String(line)}>
                  <Words line={line} />
                </p>
              ))}
            </div>
          </section>
        ))}
        <nav aria-label={others}>
          <h2>{others}</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
            {(Object.keys(legal) as LegalId[]).filter((other) => other !== id).map((other) => (
              <li key={other}>
                <Link href={`/${other}/`} className="link">
                  {legal[other].title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
