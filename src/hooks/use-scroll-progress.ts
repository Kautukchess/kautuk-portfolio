import { useEffect, useRef, type RefObject } from "react";

/**
 * Scroll-linked progress for one element: 0 while its top is below `start` (a share of the
 * viewport height from the top), 1 once its top has risen to `end`. The value eases toward
 * the scroll position, so a fast flick glides like the page line and the timeline pawn.
 * With reduced motion it reports 1 once and stays still.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  { start = 0.9, end = 0.4 }: { start?: number; end?: number } = {},
) {
  const report = useRef(onProgress);
  useEffect(() => {
    report.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      report.current(1);
      return;
    }
    let shown = -1;
    let frame = 0;

    const target = () => {
      const top = el.getBoundingClientRect().top / innerHeight;
      // Near the foot of the page the element may never rise to `end`: once the page can't
      // scroll further and it is on screen, show it in full so nothing is left faded.
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd && top < 1) return 1;
      return Math.min(1, Math.max(0, (start - top) / (start - end)));
    };
    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.14;
      if (Math.abs(goal - shown) < 0.002) shown = goal;
      report.current(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    shown = target(); // no easing on first paint
    report.current(shown);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, [ref, start, end]);
}
