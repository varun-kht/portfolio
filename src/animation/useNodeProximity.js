// src/animation/useNodeProximity.js
// ── Detects when camera is near a content node ────────────
import { useRef, useEffect } from 'react'
import { TUNNEL_LENGTH } from '@/utils/helix'
import { smoothstep } from '@/utils/math'

const TRIGGER_RADIUS = 8  // world units — how close before node activates

/**
 * Returns a ref whose .current is:
 * { activeIndex: number | null, proximity: number (0–1) }
 *
 * @param {array}  sections       - from data/sections.js
 * @param {ref}    scrollProgress - 0 to 1
 * @param {fn}     onEnter        - callback(section) when entering a node
 * @param {fn}     onLeave        - callback() when leaving a node
 */
export function useNodeProximity(sections, scrollProgress, onEnter, onLeave) {
  const state       = useRef({ activeIndex: null, proximity: 0 })
  const wasActive   = useRef(null)

  useEffect(() => {
    let rafId
    const tick = () => {
      const p      = scrollProgress.current
      const camZ   = -(p * (TUNNEL_LENGTH + 10)) + 14  // mirrors useScrollCamera

      let closest      = null
      let closestDist  = Infinity

      sections.forEach((sec, i) => {
        const nodeZ = -sec.t * TUNNEL_LENGTH
        const dist  = Math.abs(camZ - nodeZ)
        if (dist < TRIGGER_RADIUS && dist < closestDist) {
          closest     = i
          closestDist = dist
        }
      })

      const proximity = closest !== null
        ? smoothstep(TRIGGER_RADIUS, 0, closestDist)
        : 0

      state.current = { activeIndex: closest, proximity }

      // ── Fire callbacks on enter / leave ─────────────────
      if (closest !== wasActive.current) {
        if (closest !== null) onEnter?.(sections[closest], closest)
        else                  onLeave?.()
        wasActive.current = closest
      }

      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [sections, scrollProgress, onEnter, onLeave])

  return state
}
