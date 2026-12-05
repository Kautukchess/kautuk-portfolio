import { useEffect } from "react";

/** Where a pinned case sits: under the header, 24px down, and 16px lower than the one before. */
const GAP = 24;
const STEP = 16;
/** Two-column cases only; narrower, the cards are taller than the screen. */
const MIN_WIDTH = 1024;

/**
 * Stacking cases in Selected work (site.css, "Stacking cards"): turned on only while every card
 * that gets covered fits whole on screen when pinned, measured, so zoom, a larger font or longer
 * copy switches it off instead of hiding the bottom of a card. Without JavaScript the cards
 * scroll normally.
 */
export function useCaseStack() {
  useEffect(() => {
    const section = document.getElementById("work");
    const cards = Array.from(section?.querySelectorAll<HTMLElement>(".case") ?? []);
    if (!section || cards.length < 2) return;

    const check = () => {
      const header =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
      const fits =
        window.innerWidth >= MIN_WIDTH &&
        cards
          .slice(0, -1)
          .every((c, i) => header + GAP + i * STEP + c.offsetHeight + STEP <= window.innerHeight);
      section.toggleAttribute("data-stack", fits);
    };

    check();
    const ro = new ResizeObserver(check);
    cards.forEach((c) => ro.observe(c));
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
      section.removeAttribute("data-stack");
    };
  }, []);
}
