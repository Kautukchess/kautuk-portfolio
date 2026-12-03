/** Light or dark mode, stored as the side you play: "white" or "black". */
export const THEME_KEY = "kj-pieces";

/** Fired on window whenever the mode changes, so every control showing it stays in step. */
export const THEME_EVENT = "kj-theme";

/** Runs in <head> before paint: the stored choice wins, otherwise the system setting. */
export const themeBootScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var d=s?s==="black":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

/** Switch light or dark mode, remember it, and tell the page. */
export function setDarkMode(next: boolean) {
  document.documentElement.classList.toggle("dark", next);
  try {
    localStorage.setItem(THEME_KEY, next ? "black" : "white");
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}
