// src/animation/useCinematicEase.js
// ── Custom easing curves for cinematic feel ───────────────

/**
 * Exponential ease out — fast start, drifts to stop.
 * Great for camera settle after scroll.
 */
export const easeOutExpo = (t) =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t)

/**
 * Cubic ease in-out — slow start, fast middle, slow end.
 * Good for section transitions.
 */
export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/**
 * Sine ease in-out — ultra smooth, feels organic.
 * Use for ambient animations (pulse, drift).
 */
export const easeInOutSine = (t) =>
  -(Math.cos(Math.PI * t) - 1) / 2

/**
 * Elastic ease out — slight overshoot.
 * Use for node appearance pop.
 */
export const easeOutElastic = (t) => {
  const c4 = (2 * Math.PI) / 3
  return t === 0 ? 0
       : t === 1 ? 1
       : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1
}
