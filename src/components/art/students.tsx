import { looking } from './glass';

/* A class seen from behind. */
type Hair = 'short' | 'bob' | 'tail' | 'bun' | 'long';
type StudentProps = { x: number; y: number; s?: number; hair: Hair; bag?: string; hand?: boolean };

const INK = 'var(--color-night)';
const SKIN = 'var(--color-skin)';

/** (x, y) is the middle of the head. The outline is the colour behind, so people who overlap stay apart. */
function Student({ x, y, s = 1, hair, bag, hand }: StudentProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {hand && (
        <>
          <path d="M58 92 L82 -22" stroke="var(--tone)" strokeWidth="38" strokeLinecap="round" />
          <path d="M80 -8 L84 -34" stroke={SKIN} strokeWidth="19" strokeLinecap="round" />
          <path d="M58 92 L79 4" stroke="#fff" strokeWidth="29" strokeLinecap="round" />
        </>
      )}
      <path d="M-76 190V96c0-30 24-42 54-49h44c30 7 54 19 54 49v94z" fill="#fff" stroke="var(--tone)" strokeWidth="5" />
      <path d="M-12 20h24v30l-12 10-12-10z" fill={SKIN} />
      <path d="M-24 45 0 62l24-17 7 12L0 80l-31-23z" fill="#dbe7e1" />
      {bag && (
        <>
          <path d="M-46 60v44M46 60v44" stroke={bag} strokeWidth="13" />
          <rect x="-46" y="86" width="92" height="112" rx="20" fill={bag} />
          <rect x="-28" y="126" width="56" height="9" rx="4.5" fill={INK} opacity=".28" />
        </>
      )}
      <circle cx="-31" cy="4" r="8" fill={SKIN} />
      <circle cx="31" cy="4" r="8" fill={SKIN} />
      <circle r="32" fill={INK} />
      {hair === 'bob' && <path d="M-34-4h68v28c0 12-12 16-34 16s-34-4-34-16z" fill={INK} />}
      {hair === 'long' && <path d="M-33-4h66v88c0 16-14 20-33 20s-33-4-33-20z" fill={INK} />}
      {hair === 'tail' && (
        <>
          <path d="M-11 12h22l6 62c1 12-6 20-17 20s-18-8-17-20z" fill={INK} />
          <rect x="-13" y="10" width="26" height="10" rx="5" fill="var(--color-coral)" />
        </>
      )}
      {hair === 'bun' && <circle cy="-34" r="15" fill={INK} />}
    </g>
  );
}

/* The rest of the class. The gap around 1660 is for the one who asks. */
const crowd: StudentProps[] = [
  { x: 66, y: 586, hair: 'tail' },
  { x: 212, y: 566, hair: 'short', bag: 'var(--color-green)' },
  { x: 358, y: 586, hair: 'long' },
  { x: 504, y: 566, hair: 'short', hand: true },
  { x: 650, y: 586, hair: 'bun', bag: 'var(--color-coral)' },
  { x: 796, y: 566, hair: 'bob' },
  { x: 942, y: 586, hair: 'short', bag: 'var(--color-sky)' },
  { x: 1088, y: 566, hair: 'tail' },
  { x: 1234, y: 586, hair: 'short', bag: 'var(--color-green)' },
  { x: 1380, y: 566, hair: 'long' },
  { x: 1938, y: 586, hair: 'short', hand: true },
  { x: 2084, y: 566, hair: 'bun', bag: 'var(--color-coral)' },
  { x: 2230, y: 586, hair: 'bob' },
  { x: 2376, y: 566, hair: 'short', bag: 'var(--color-sky)' },
  { x: 2522, y: 586, hair: 'tail' },
];

/** The whole class, and one student holding up Curious, the glass with eyes from the logo. The line starts in the hand. */
export function ClassScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 2600 700" className={className} aria-hidden="true">
      {crowd.map((p) => (
        <Student key={p.x} {...p} />
      ))}
      <path d="M1840 490 1856 432" stroke={SKIN} strokeWidth="34" />
      <path d="M1768 690 1843 484" stroke="#fff" strokeWidth="54" strokeLinecap="round" />
      <Student x={1660} y={536} s={1.81} hair="short" bag="var(--color-green)" />
      <circle className="glass" cx="1650" cy="205" r="140" />
      <path className="lens" pathLength="1" d="M1882 437 1753 308A146 146 0 1 1 1753.2 307.8" fill="none" stroke="var(--color-coral)" strokeWidth="70" />
      <g {...looking({ x: 1650, y: 205, dx: -10, dy: 17, far: 32 })}>
        <g className="eyes">
          <circle cx="1618" cy="188" r="31" />
          <circle cx="1702" cy="188" r="31" />
        </g>
      </g>
      <path d="M1836 442 1872 406" stroke={SKIN} strokeWidth="38" strokeLinecap="round" />
    </svg>
  );
}

/** Three friends, one with a hand up. */
export function Trio({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 330" className={className} aria-hidden="true">
      <Student x={120} y={190} s={1.1} hair="long" bag="var(--color-coral)" />
      <Student x={300} y={150} s={1.4} hair="tail" hand />
      <Student x={456} y={200} s={1.05} hair="short" bag="var(--color-green)" />
    </svg>
  );
}
