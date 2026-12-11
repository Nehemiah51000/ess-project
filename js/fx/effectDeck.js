/** Shuffled "deck" so every effect plays once before any repeats. */
import { shuffle } from "../utils/random.js";

/**
 * @param {Record<string, Function>} effects
 * @returns {{ next: () => Function }}
 */
export function createEffectDeck(effects) {
  const all = Object.values(effects);
  let pile = [];

  return {
    next() {
      if (pile.length === 0) pile = shuffle(all);
      return pile.pop();
    },
  };
}
