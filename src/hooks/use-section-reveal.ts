import { useEffect } from "react";

/**
 * Scroll reveal: each section's heading and content rise into place the first time the
 * section scrolls into view. Hidden only once this runs, so without JavaScript all shows.
 */
export function useSectionReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > .section"));
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    document.documentElement.classList.add("reveal-ready");
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
