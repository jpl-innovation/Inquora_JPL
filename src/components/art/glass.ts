/** Where the glass is, how the eyes come to its middle, and how far they may go from there without leaving it. In the drawing's own units. */
export type Glass = { x: number; y: number; dx: number; dy: number; far: number };
/** For the group around two eyes that follow the pointer (components/ui/look.tsx). */
export const looking = (glass: Glass) => ({ className: 'look', 'data-look': JSON.stringify(glass) });
