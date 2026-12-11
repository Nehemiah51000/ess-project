/** Small random helpers shared across the effects. */

/** @returns {number} a float in [min, max) */
export const randomBetween = (min, max) => min + Math.random() * (max - min);

/** @returns {T} a random item of a non-empty array */
export const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

/** Fisher-Yates shuffle. Returns a new array. */
export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
