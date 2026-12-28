const GATE = /@media\s*\(hover:\s*hover\)\s*\{/g;
const HELD = '[data-finger]'; // under a finger
const AWAKE = ':is([data-finger], [data-wake])'; // or just scrolled to the middle of the screen

/** Is this place in the selector between the brackets of a :has()? */
const inHas = (before) => {
  let open = 0;
  for (const c of before.slice(before.lastIndexOf(':has(') + 5)) open += c === '(' ? 1 : c === ')' ? -1 : 0;
  return before.includes(':has(') && open >= 0;
};

/** The same rules for a finger. What steps back beside the thing pointed at does so only under a finger, never while scrolling.
    Nor does a :has() listen to scrolling: it makes the browser look through half the page again, and a slow phone drops frames. */
const twin = (css, also = '') =>
  css.replace(/[^{};]+(?=\{)/g, (selector) =>
    selector.replaceAll(':hover', (_, at) => {
      const touch = selector.includes(':not(:hover)') || inHas(selector.slice(0, at)) ? HELD : AWAKE;
      return also ? `:is(${also}, ${touch})` : touch;
    }),
  );

/** Everything that answers to a mouse also answers to a finger: each rule is written once, for the mouse. See components/ui/touch.tsx. */
export default function touchStyles(css) {
  let out = '';
  let from = 0;
  for (const gate of css.matchAll(GATE)) {
    const start = gate.index + gate[0].length;
    let end = start;
    for (let open = 1; open; end++) open += css[end] === '{' ? 1 : css[end] === '}' ? -1 : 0;
    out += twin(css.slice(from, gate.index), ':hover') + css.slice(gate.index, end) + twin(css.slice(start, end - 1));
    from = end;
  }
  return out + twin(css.slice(from), ':hover');
}
