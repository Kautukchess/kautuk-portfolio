/** Light or dark mode, stored as the side you play: "white" or "black". */
export const THEME_KEY = "kj-pieces";

/** Fired on window whenever the mode changes, so every control showing it stays in step. */
export const THEME_EVENT = "kj-theme";

/** Runs in <head> before paint: the stored choice wins, otherwise the system setting. */
export const themeBootScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var d=s?s==="black":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

/**
 * Switch light or dark mode, remember it, and tell the page. The whole page cross-fades in one
 * step (site.css, "Theme switch"); element transitions are held off meanwhile, so nothing shows
 * a mix of old and new colours. Without View Transitions, or with reduced motion, it switches at
 * once.
 */
export function setDarkMode(next: boolean) {
  const root = document.documentElement;
  const apply = () => {
    root.classList.toggle("dark", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  root.classList.add("theme-switching");
  const done = () => requestAnimationFrame(() => root.classList.remove("theme-switching"));

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && !document.hidden && typeof document.startViewTransition === "function") {
    const t = document.startViewTransition(apply);
    // A transition the browser cancels (the tab hidden mid-switch) still applies the theme;
    // its promises reject, which is expected, so they are not reported as errors.
    t.ready.catch(() => {});
    t.finished.catch(() => {}).finally(done);
  } else {
    apply();
    done();
  }

  try {
    localStorage.setItem(THEME_KEY, next ? "black" : "white");
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
}
