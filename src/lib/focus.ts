/** Takes the student to the part of the page that needs work. */
export function goToPart(id: string, behavior?: ScrollBehavior) {
  const el = document.getElementById(id);
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: 'center', behavior });
}
