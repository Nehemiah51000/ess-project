/** Theme state: read, set, toggle and persist. */

const STORAGE_KEY = "theme"; // keep in sync with js/theme-init.js
const THEME_COLORS = { dark: "#120d1c", light: "#ffc08a" }; // browser UI tint

/** @returns {"dark" | "light"} */
export function getTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Updates the browser chrome colour to match the active theme. */
export function syncThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = THEME_COLORS[getTheme()];
}

/** @param {"dark" | "light"} theme */
export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* storage blocked */ }
  syncThemeColor();
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}
