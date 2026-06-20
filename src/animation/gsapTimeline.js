// src/animation/gsapTimeline.js
// ── GSAP-powered UI transition sequences ──────────────────
import gsap from 'gsap'

/**
 * Fade a DOM element in.
 * @param {string|Element} target - CSS selector or DOM node
 * @param {number} duration
 * @param {number} delay
 */
export function fadeIn(target, duration = 0.6, delay = 0) {
  return gsap.to(target, {
    opacity:  1,
    y:        0,
    duration,
    delay,
    ease: 'power2.out',
  })
}

/**
 * Fade a DOM element out.
 */
export function fadeOut(target, duration = 0.4, delay = 0) {
  return gsap.to(target, {
    opacity:  0,
    y:        8,
    duration,
    delay,
    ease: 'power2.in',
  })
}

/**
 * Animate node label in — tag first, then title, then sub.
 */
export function animateNodeLabel(tagEl, titleEl, subEl) {
  const tl = gsap.timeline()
  tl.fromTo(tagEl,   { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
  tl.fromTo(titleEl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
  tl.fromTo(subEl,   { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.25')
  return tl
}

/**
 * Animate node label out.
 */
export function hideNodeLabel(tagEl, titleEl, subEl) {
  return gsap.to([tagEl, titleEl, subEl], {
    opacity:  0,
    y:       -8,
    duration: 0.3,
    stagger:  0.05,
    ease: 'power2.in',
  })
}

/**
 * Finale constellation entrance — stagger the social links.
 */
export function animateFinale(linksEl) {
  return gsap.fromTo(
    linksEl,
    { opacity: 0, scale: 0.9, y: 20 },
    {
      opacity:  1,
      scale:    1,
      y:        0,
      duration: 0.8,
      stagger:  0.12,
      ease: 'power3.out',
    }
  )
}
