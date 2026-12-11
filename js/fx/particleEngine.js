/**
 * Particle engine: owns the canvas, the animation loop and particle state.
 * Effects talk to it only through `emit`, `ring`, `color`, `width` and `height`.
 */
import { ENGINE, PALETTES } from "../config.js";
import { randomBetween, randomItem } from "../utils/random.js";
import { DRAWERS, drawRing } from "./draw.js";

const PARTICLE_DEFAULTS = {
  vx: 0, vy: 0, // velocity (px per frame)
  radius: 2,
  life: 1, // 1 = fresh, 0 = gone; doubles as alpha
  decay: 0.006, // life lost per frame
  gravity: 0, // added to vy each frame
  friction: 0.985, // velocity multiplier each frame
  kind: "glow", // key into DRAWERS
  angle: 0, spin: 0, // rotation, used by confetti
};

const RING_DEFAULTS = { radius: 4, speed: 5, life: 1 };

/**
 * @param {HTMLCanvasElement} canvas
 * @param {() => "dark" | "light"} getTheme
 * @param {{ ambient: boolean }} options `ambient` enables drifting embers
 */
export function createParticleEngine(canvas, getTheme, { ambient }) {
  const ctx = canvas.getContext("2d");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, ENGINE.maxPixelRatio);
  const particles = [];
  const rings = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  /** A random "r,g,b" colour from the active theme's palette. */
  const color = () => randomItem(PALETTES[getTheme()]);

  /** Adds one particle. Unspecified fields fall back to PARTICLE_DEFAULTS. */
  function emit(options) {
    if (particles.length >= ENGINE.maxParticles) particles.splice(0, ENGINE.trimCount);
    particles.push({ ...PARTICLE_DEFAULTS, color: color(), ...options });
  }

  /** Adds one expanding ring. */
  function ring(options) {
    rings.push({ ...RING_DEFAULTS, color: color(), ...options });
  }

  /** Slow ember rising from the bottom edge. */
  function spawnEmber() {
    emit({
      x: randomBetween(0, width),
      y: height + 10,
      vx: randomBetween(-0.2, 0.2),
      vy: -randomBetween(0.4, 1.4),
      radius: randomBetween(0.8, 2.2),
      decay: randomBetween(0.002, 0.005),
      friction: 1,
    });
  }

  function stepParticle(p) {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= p.friction;
    p.vy = p.vy * p.friction + p.gravity;
    p.angle += p.spin;
    p.life -= p.decay;
  }

  const isGone = (p) => p.life <= 0 || p.y > height + 40;

  function frame() {
    ctx.clearRect(0, 0, width, height);
    // Additive light on dark backgrounds; normal blending on light ones.
    ctx.globalCompositeOperation = getTheme() === "dark" ? "lighter" : "source-over";

    if (ambient && Math.random() < ENGINE.emberChance) spawnEmber();

    // Iterate backwards so splice() never skips an item.
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      stepParticle(p);
      if (isGone(p)) { particles.splice(i, 1); continue; }
      DRAWERS[p.kind](ctx, p, Math.max(p.life, 0));
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.radius += r.speed;
      r.speed *= 0.97;
      r.life -= 0.018;
      if (r.life <= 0) { rings.splice(i, 1); continue; }
      drawRing(ctx, r);
    }

    requestAnimationFrame(frame);
  }

  function start() {
    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
  }

  return {
    start, emit, ring, color,
    get width() { return width; },
    get height() { return height; },
  };
}
