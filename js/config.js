/**
 * Central configuration. Change copy, palettes and timings here,
 * not inside components.
 */

/** The message. `emphasis` lists words (punctuation included) shown in italic accent. */
export const MESSAGE = {
  text: "No such thing as a life that\u2019s better than yours.",
  emphasis: ["better", "yours."],
};

/** Particle colours as "r,g,b" strings, per theme. */
export const PALETTES = {
  dark: ["255,226,170", "240,196,120", "241,183,166", "255,250,240"],
  light: ["255,120,80", "255,80,120", "255,165,60", "200,55,95"],
};

/** Particle engine tuning. */
export const ENGINE = {
  maxParticles: 1600,
  trimCount: 300, // how many oldest particles to drop when the cap is hit
  emberChance: 0.3, // per-frame chance of spawning a drifting ember
  maxPixelRatio: 2,
};

/** Effects played automatically on load. `at` is a fraction of the viewport. */
export const INTRO = [
  { effect: "bloom", delayMs: 300, at: { x: 0.5, y: 0.5 } },
  { effect: "spiral", delayMs: 2200, at: { x: 0.5, y: 0.46 } },
];

/** Vibration pulse on tap, in milliseconds (ignored where unsupported). */
export const HAPTIC_MS = 12;
