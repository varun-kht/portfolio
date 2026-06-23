// src/hooks/useScroll.js
// Snap-scroll — each wheel/swipe event advances exactly one section
// Sections defined by scroll progress (p) values matching camera waypoints
import { useEffect, useRef } from 'react'
import { lerp, clamp } from '@/utils/math'

// ── Section snap points ───────────────────────────────────────────────────────
// Each value is the scroll-progress (p) target for that section
// Must align with the camera spline waypoints in UnifiedCamera.jsx
export const SNAP_POINTS = [
  0.000,  // 0 — opening far shot (approach begins)
  0.333,  // 1 — arrived at landing figure
  0.417,  // 2 — cube 1   (Y = -9)
  0.458,  // 3 — cube 2   (Y = -16.5)
  0.500,  // 4 — cube 3   (Y = -24)
  0.542,  // 5 — cube 4   (Y = -31.5)
  0.583,  // 6 — cube 5   (Y = -39)
  0.750,  // 7 — portal entrance
  1.000,  // 8 — platform finale
]

// How long to block further snaps after one fires (ms)
// Gives the camera time to reach the new position before the next event
const DEBOUNCE_MS = 900

export function useScroll(_speed) {
  const progress   = useRef(0)
  const section    = useRef(0)          // current section index
  const isSnapping = useRef(false)      // debounce flag

  useEffect(() => {
    // ── Advance/retreat by one section ───────────────────────────────────────
    const advance = (dir) => {
      if (isSnapping.current) return
      const next = clamp(section.current + dir, 0, SNAP_POINTS.length - 1)
      if (next === section.current) return
      section.current = next
      isSnapping.current = true
      setTimeout(() => { isSnapping.current = false }, DEBOUNCE_MS)
    }

    // Wheel — one event = one section regardless of deltaY magnitude
    const onWheel = (e) => {
      e.preventDefault()
      advance(e.deltaY > 0 ? 1 : -1)
    }

    // Touch — require a minimum swipe before committing
    let touchStartY = 0
    let touchConsumed = false
    const onTouchStart = (e) => {
      touchStartY  = e.touches[0].clientY
      touchConsumed = false
    }
    const onTouchMove = (e) => {
      e.preventDefault()
      if (touchConsumed) return
      const dy = touchStartY - e.touches[0].clientY
      if (Math.abs(dy) < 30) return      // minimum 30px swipe
      advance(dy > 0 ? 1 : -1)
      touchConsumed = true               // only one section per gesture
    }

    window.addEventListener('wheel',      onWheel,      { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true  })
    window.addEventListener('touchmove',  onTouchMove,  { passive: false })

    // Smooth interpolation toward the current section's target p value
    let raf
    const smooth = () => {
      const target = SNAP_POINTS[section.current]
      progress.current = lerp(progress.current, target, 0.05)
      raf = requestAnimationFrame(smooth)
    }
    raf = requestAnimationFrame(smooth)

    return () => {
      window.removeEventListener('wheel',      onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove',  onTouchMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return progress
}
