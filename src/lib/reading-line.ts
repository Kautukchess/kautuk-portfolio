/** The reading line: the timeline reacts to what crosses it. */
export const readingLine = () => window.innerHeight * 0.475;

/**
 * Index of the last entry whose top has passed the reading line, or -1 before the first.
 * Used by the timeline to decide which role is current.
 */
export function timelineIndexAt(list: Element, y: number): number {
  let index = -1;
  list.querySelectorAll(":scope > li").forEach((li, i) => {
    if (li.getBoundingClientRect().top <= y) index = i;
  });
  return index;
}
