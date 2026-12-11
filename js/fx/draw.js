/** Canvas drawing primitives. One drawer per particle `kind`. */

const TAU = Math.PI * 2;
const rgba = (color, alpha) => `rgba(${color},${alpha})`;

/** Traces and fills a heart centred near (x, y). */
function fillHeart(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.35);
  ctx.bezierCurveTo(x - size, y - size * 0.3, x - size * 0.6, y - size * 1.1, x, y - size * 0.5);
  ctx.bezierCurveTo(x + size * 0.6, y - size * 1.1, x + size, y - size * 0.3, x, y + size * 0.35);
  ctx.fill();
}

/** Drawers receive the context, the particle and its current alpha. */
export const DRAWERS = {
  /** Soft round glow. */
  glow(ctx, p, alpha) {
    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
    gradient.addColorStop(0, rgba(p.color, alpha));
    gradient.addColorStop(1, rgba(p.color, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius * 4, 0, TAU);
    ctx.fill();
  },

  heart(ctx, p, alpha) {
    ctx.fillStyle = rgba(p.color, alpha);
    fillHeart(ctx, p.x, p.y, p.radius * 2.2);
  },

  /** Rotating rectangle; vertical squash fakes a 3D flip. */
  confetti(ctx, p, alpha) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(1, Math.cos(p.angle * 3));
    ctx.fillStyle = rgba(p.color, alpha);
    ctx.fillRect(-p.radius, -p.radius * 0.5, p.radius * 2, p.radius);
    ctx.restore();
  },

  /** Four-point sparkle: a thin cross plus a bright core. */
  spark(ctx, p, alpha) {
    const arm = p.radius * 4;
    ctx.fillStyle = rgba(p.color, alpha);
    ctx.fillRect(p.x - arm, p.y - 0.6, arm * 2, 1.2);
    ctx.fillRect(p.x - 0.6, p.y - arm, 1.2, arm * 2);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, TAU);
    ctx.fill();
  },
};

/** Expanding outline circle. */
export function drawRing(ctx, ring) {
  ctx.strokeStyle = rgba(ring.color, ring.life);
  ctx.lineWidth = 2.5 * ring.life + 0.5;
  ctx.beginPath();
  ctx.arc(ring.x, ring.y, ring.radius, 0, TAU);
  ctx.stroke();
}
