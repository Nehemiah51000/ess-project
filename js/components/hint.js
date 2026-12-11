/** Hint behaviour: it has done its job after the first tap, so it fades away. */

/** @param {HTMLElement} hint */
export function initHint(hint) {
  document.addEventListener(
    "pointerdown",
    () => hint.classList.add("is-dismissed"),
    { once: true },
  );
}
