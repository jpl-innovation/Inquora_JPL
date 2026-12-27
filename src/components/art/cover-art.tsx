import type { CSSProperties } from 'react';

const INK = 'var(--color-night)'; // on paper and on colours, which stay light in the dark
const CORAL = 'var(--color-coral)';
const YELLOW = 'var(--art-yellow, var(--color-yellow))';
const SKY = 'var(--art-sky, var(--color-sky))';
const BRANCH = 'var(--art-coral, var(--color-coral))';
const LINE = 'var(--art-ink, var(--color-ink))'; // drawn straight on the cover, not on paper

const nth = (n: number) => ({ '--n': n }) as CSSProperties;

/* Every picture is made from the same parts: a thick stroke and a round dot. Drawn on 300 by 400.
   The a- classes move once when the book is pointed at (styles/books.css), --n says in which order. */
const art = {
  ask: (
    <>
      <path d="M52 30H252V140H180L152 172 124 140H52Z" fill="#fff" stroke="var(--hook, var(--color-coral))" strokeWidth="20" strokeLinejoin="round" />
      {['M80 56h144', 'M104 84h96', 'M128 112h48'].map((d, i) => (
        <path key={d} className="a-write" style={nth(i)} d={d} stroke={INK} strokeWidth="13" />
      ))}
      <path d="M92 400V300c0-26 20-40 60-40s60 14 60 40v100z" fill={SKY} />
      <path d="M142 236h20v28l-10 9-10-9z" fill="var(--color-skin)" />
      <circle cx="152" cy="217" r="29" fill="var(--head, var(--color-ink))" />
      <circle cx="122" cy="220" r="7" fill="var(--color-skin)" />
      <circle cx="182" cy="220" r="7" fill="var(--color-skin)" />
    </>
  ),
  source: (
    <>
      <rect x="52" y="22" width="150" height="260" fill="var(--color-mint)" />
      <path d="M72 48h110M72 72h84M72 96h110M72 120h96M72 144h110M72 168h70M72 192h110" stroke={INK} strokeWidth="8" />
      <g className="a-search">
        <path d="M232 166 340 290" stroke={LINE} strokeWidth="32" />
        <circle cx="184" cy="112" r="68" fill="#fff" stroke="var(--ring, var(--color-yellow))" strokeWidth="21" />
        <path d="M140 84h88M150 140h68" stroke={INK} strokeWidth="17" />
        <path d="M132 112h104" stroke={CORAL} strokeWidth="17" />
      </g>
    </>
  ),
  evidence: (
    <>
      <path d="M156 34V400" stroke={LINE} strokeWidth="15" />
      <path className="a-beam" d="M56 38 256 66" stroke={LINE} strokeWidth="15" strokeLinecap="round" />
      <circle cx="156" cy="52" r="19" fill={YELLOW} />
      <g className="a-pan" style={{ '--way': 1 } as CSSProperties}>
        <path d="M56 46 26 140M56 46l30 94" stroke={LINE} strokeWidth="5" />
        <path d="M18 142h76" stroke={LINE} strokeWidth="13" strokeLinecap="round" />
        <path d="M56 68v36" stroke="#fff" strokeWidth="17" />
        <circle cx="56" cy="123" r="9.5" fill="#fff" />
      </g>
      <g className="a-pan" style={{ '--way': -1 } as CSSProperties}>
        <path d="M256 74l-32 114M256 74l30 114" stroke={LINE} strokeWidth="5" />
        <path d="M212 190h84" stroke={LINE} strokeWidth="13" strokeLinecap="round" />
        {[[228, 171], [254, 171], [280, 171], [241, 148], [267, 148], [254, 125]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="12.5" fill="#fff" />
        ))}
      </g>
    </>
  ),
  citation: (
    <>
      {[78, 198].map((x) => (
        <path key={x} className="a-hop" style={nth(x === 78 ? 0 : 1)} transform={`translate(${x} 4)`} d="M54 22C4 34-48 76-48 142a48 48 0 1 0 48-48c-3 0-7 0-10 1 7-20 28-36 64-43z" fill={x === 78 ? LINE : '#fff'} />
      ))}
    </>
  ),
  brief: (
    <>
      {([[44, 40, YELLOW], [98, 28, BRANCH], [156, 40, SKY], [212, 28, '#fff'], [264, 44, BRANCH]] as const).map(([x, y, fill], i) => (
        <g key={x} className="a-drop" style={nth(i)}>
          <path d={`M${x} ${y}C${x} 104 156 84 156 160`} fill="none" stroke={fill} strokeWidth="9" />
          <circle cx={x} cy={y} r="19" fill={fill} />
        </g>
      ))}
      <circle className="a-swell" cx="156" cy="164" r="42" fill={YELLOW} />
    </>
  ),
  tree: (
    <>
      <path d="M62 116H146M146 44V188M146 44H232M146 188H232" stroke="#fff" strokeWidth="8" fill="none" />
      <path d="M62 116H236" stroke={LINE} strokeWidth="15" />
      <circle cx="66" cy="116" r="40" fill={LINE} />
      <circle className="a-pop" style={nth(0)} cx="238" cy="44" r="21" fill="#fff" />
      <circle className="a-pop" style={nth(1)} cx="238" cy="188" r="21" fill="#fff" />
      <circle className="a-swell" cx="240" cy="116" r="34" fill={YELLOW} />
    </>
  ),
  table: (
    <>
      {[[88, 40], [58, 104], [104, 72], [118, 30], [74, 56]].map(([left, right], i) => (
        <g key={left} className="a-pop" style={nth(i)}>
          <rect x={140 - left!} y={36 + i * 42} width={left} height="28" fill={LINE} />
          <rect x="178" y={36 + i * 42} width={right} height="28" fill={YELLOW} />
          <circle cx="159" cy={50 + i * 42} r="11" fill="#fff" />
        </g>
      ))}
    </>
  ),
  report: (
    <>
      <rect x="86" y="24" width="168" height="230" fill={SKY} transform="rotate(7 170 140)" />
      <rect x="54" y="30" width="172" height="236" fill="#fff" />
      <path d="M76 62h96" stroke={INK} strokeWidth="13" />
      <path d="M78 104v104h128" stroke={INK} strokeWidth="5" fill="none" />
      <path d="M88 126 200 192" stroke={YELLOW} strokeWidth="21" />
      {[[94, 120], [108, 146], [122, 134], [138, 162], [150, 150], [166, 180], [182, 170], [194, 194]].map(([x, y], i) => (
        <circle key={x} className="a-pop" style={nth(i)} cx={x} cy={y} r="5.5" fill={INK} />
      ))}
    </>
  ),
  chart: (
    <>
      <path d="M44 30V262H262" stroke={LINE} strokeWidth="13" fill="none" />
      {([[92, 176, SKY], [148, 118, YELLOW], [204, 62, '#fff']] as const).map(([x, top, fill], i) => (
        <path key={x} className="a-grow" style={nth(i)} d={`M${x} 255V${top}`} stroke={fill} strokeWidth="38" />
      ))}
    </>
  ),
  sheet: (
    <>
      <rect x="38" y="34" width="224" height="214" fill="#fff" />
      {[0, 1, 2, 3].flatMap((row) => [0, 1, 2].map((col) => (
        <rect key={`${row}-${col}`} className="a-pop" style={nth(row + col)} x={50 + col * 70} y={46 + row * 50} width="60" height="40" fill={row === 0 ? INK : (row + col) % 3 === 0 ? CORAL : 'var(--color-mint)'} />
      )))}
    </>
  ),
  poster: (
    <>
      <path d="M92 230 60 400M208 230l32 170" stroke="#fff" strokeWidth="9" />
      <rect x="42" y="26" width="216" height="222" fill="var(--board, var(--color-coral))" />
      <path d="M58 52H148V126H118L103 148 88 126H58Z" fill="#fff" />
      <path d="M72 74h62M82 100h42" stroke={INK} strokeWidth="11" />
      <circle cx="103" cy="190" r="22" fill={INK} />
      {['M170 210V150', 'M200 210V110', 'M230 210V72'].map((d, i) => (
        <path key={d} className="a-grow" style={nth(i)} d={d} stroke={INK} strokeWidth="19" />
      ))}
    </>
  ),
};
export type ArtName = keyof typeof art;

export function CoverArt({ name, className = '' }: { name: ArtName; className?: string }) {
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true">
      {art[name]}
    </svg>
  );
}

/** People in a ring, each with something to say. */
export function Agora({ className = '' }: { className?: string }) {
  const people = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.round(260 + Math.cos(a) * 176), y: Math.round(228 + Math.sin(a) * 150), i };
  });
  const says = [YELLOW, '#fff', SKY];
  return (
    <svg viewBox="0 0 520 440" className={className} aria-hidden="true">
      <ellipse cx="260" cy="228" rx="112" ry="92" fill={YELLOW} />
      <path d="M306 272 278 244" stroke={INK} strokeWidth="19" />
      <circle cx="252" cy="218" r="37" fill="#fff" stroke={INK} strokeWidth="19" />
      <circle cx="243" cy="213" r="7.5" fill="#e0a100" />
      <circle cx="265" cy="213" r="7.5" fill="#e0a100" />
      {people.map(({ x, y, i }) => (
        <g key={i}>
          {i % 3 === 0 && (
            <g className="a-pop" style={nth(i)}>
              <path transform={`translate(${x + 18} ${y - 62})`} d="M0 0h56v34H24L10 48V34H0z" fill={says[(i / 3) % 3]} />
            </g>
          )}
          <circle className="a-hop" style={nth(i / 2.5)} cx={x} cy={y} r="27" fill={LINE} />
        </g>
      ))}
    </svg>
  );
}

/** Three notebooks in a pile, waiting for a question. */
export function Pile({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 330" className={className} aria-hidden="true">
      {([[-15, 78, SKY], [13, 226, CORAL], [-2, 150, YELLOW]] as const).map(([turn, x, fill]) => (
        <g key={x} transform={`translate(${x} 30) rotate(${turn} 75 130)`}>
          <rect width="176" height="240" rx="9" fill={fill} />
          <rect width="13" height="240" fill={INK} opacity=".22" />
          <rect x="36" y="112" width="118" height="92" fill="#fff" />
          <path d="M50 142h90M50 164h90M50 186h54" stroke={INK} strokeWidth="4" />
        </g>
      ))}
    </svg>
  );
}
