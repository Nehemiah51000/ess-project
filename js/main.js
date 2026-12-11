/** Entry point: wires components and the particle engine together. */
import { HAPTIC_MS, INTRO, MESSAGE } from "./config.js";
import { getTheme } from "./theme.js";
import { renderMessage } from "./components/message.js";
import { initThemeToggle } from "./components/themeToggle.js";
import { initHint } from "./components/hint.js";
import { createParticleEngine } from "./fx/particleEngine.js";
import { createEffectDeck } from "./fx/effectDeck.js";
import { EFFECTS } from "./fx/effects.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// UI components
renderMessage(document.getElementById("message"), MESSAGE);
initThemeToggle(document.getElementById("theme-toggle"));
initHint(document.getElementById("hint"));

// Particles
const engine = createParticleEngine(document.getElementById("fx-canvas"), getTheme, {
  ambient: !reducedMotion,
});
engine.start();

// Opening show
if (!reducedMotion) {
  INTRO.forEach(({ effect, delayMs, at }) => {
    setTimeout(() => EFFECTS[effect](engine, engine.width * at.x, engine.height * at.y), delayMs);
  });
}

// Every tap plays the next effect from the shuffled deck
const deck = createEffectDeck(EFFECTS);
document.addEventListener("pointerdown", (event) => {
  deck.next()(engine, event.clientX, event.clientY);
  navigator.vibrate?.(HAPTIC_MS);
});
