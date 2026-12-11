/**
 * Tap effects. Each is `(engine, x, y) => void` and uses only the engine API.
 * To add one: write a function, add it to EFFECTS. The deck picks it up.
 */
import { randomBetween as rand } from "../utils/random.js";

const TAU = Math.PI * 2;

/** Particles flying outward in random directions. Extra options go to emit(). */
function radialBurst(engine, x, y, { count, speed, radius, decay, ...particle }) {
  for (let i = 0; i < count; i++) {
    const angle = rand(0, TAU);
    const velocity = rand(...speed);
    engine.emit({
      x, y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      radius: rand(...radius),
      decay: rand(...decay),
      ...particle,
    });
  }
}

export const EFFECTS = {
  /** Warm omnidirectional bloom. */
  bloom(engine, x, y) {
    radialBurst(engine, x, y, { count: 150, speed: [1, 6], radius: [1, 3], decay: [0.005, 0.012], gravity: 0.03 });
  },

  /** Three expanding rings plus an even circle of sparks. */
  shockwave(engine, x, y) {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => engine.ring({ x, y, speed: 5 + i }), i * 140);
    }
    const sparks = 60;
    for (let i = 0; i < sparks; i++) {
      const angle = (i / sparks) * TAU;
      engine.emit({
        x, y, kind: "spark",
        vx: Math.cos(angle) * 4.5, vy: Math.sin(angle) * 4.5,
        radius: rand(1, 2), decay: 0.012, friction: 0.97,
      });
    }
  },

  /** Hearts floating up and drifting sideways. */
  hearts(engine, x, y) {
    for (let i = 0; i < 26; i++) {
      engine.emit({
        x: x + rand(-20, 20), y, kind: "heart",
        vx: rand(-2, 2), vy: rand(-5, -1.5),
        radius: rand(3, 7), decay: 0.007, gravity: 0.02, friction: 0.99,
      });
    }
  },

  /** Tumbling confetti thrown upward, then falling. */
  confetti(engine, x, y) {
    for (let i = 0; i < 100; i++) {
      engine.emit({
        x, y, kind: "confetti",
        vx: rand(-6, 6), vy: rand(-9, -2),
        radius: rand(3, 6), decay: 0.005, gravity: 0.18, friction: 0.98,
        angle: rand(0, 6), spin: rand(-0.2, 0.2),
      });
    }
  },

  /** Particles launched on a widening spiral. */
  spiral(engine, x, y) {
    for (let i = 0; i < 150; i++) {
      const angle = i * 0.42;
      const velocity = 0.8 + i * 0.05;
      engine.emit({
        x, y,
        vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity,
        radius: rand(1, 2.6), decay: 0.009, friction: 0.99,
      });
    }
  },

  /** Three staggered bursts around the tap, each a single colour. */
  fireworks(engine, x, y) {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        radialBurst(engine, x + rand(-140, 140), y + rand(-120, 60), {
          count: 80, speed: [1, 5.5], radius: [1, 2.4], decay: [0.011, 0.011],
          gravity: 0.05, friction: 0.975, color: engine.color(),
        });
      }, i * 220);
    }
  },

  /** Sparkles drifting down the whole screen, plus a small pop at the tap. */
  starfall(engine, x, y) {
    for (let i = 0; i < 45; i++) {
      engine.emit({
        x: rand(0, engine.width), y: rand(-60, -5), kind: "spark",
        vx: rand(-0.5, 0.5), vy: rand(1.5, 4),
        radius: rand(1.5, 3), decay: 0.006, gravity: 0.02, friction: 1,
      });
    }
    radialBurst(engine, x, y, { count: 30, speed: [2, 2], radius: [2, 2], decay: [0.015, 0.015] });
  },
};
