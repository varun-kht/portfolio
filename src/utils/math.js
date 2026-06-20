// src/utils/math.js
// ── Core math helpers used everywhere ────────────────────

/** Linear interpolation */
export const lerp = (a, b, t) => a + (b - a) * t

/** Clamp value between min and max */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

/** Map a value from one range to another */
export const map = (value, inMin, inMax, outMin, outMax) => {
  const t = (value - inMin) / (inMax - inMin)
  return lerp(outMin, outMax, clamp(t, 0, 1))
}

/** Smooth step (ease in-out) */
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

/** Smoother step (Ken Perlin's version — even softer) */
export const smootherstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * t * (t * (t * 6 - 15) + 10)
}

/** Degrees to radians */
export const degToRad = (deg) => (deg * Math.PI) / 180

/** Distance between two 2D points */
export const dist2D = (x1, y1, x2, y2) =>
  Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
