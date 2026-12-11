/** Theme toggle button behaviour. */
import { syncThemeColor, toggleTheme } from "../theme.js";

/** @param {HTMLButtonElement} button */
export function initThemeToggle(button) {
  syncThemeColor();

  // Keep presses on the button from also firing a particle effect.
  button.addEventListener("pointerdown", (event) => event.stopPropagation());
  button.addEventListener("click", toggleTheme);
}
