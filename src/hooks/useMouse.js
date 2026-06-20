// src/hooks/useMouse.js
// ── Normalized mouse position (-1 to +1) as a ref ────────
import { useEffect, useRef } from 'react'
import { lerp } from '@/utils/math'

/**
 * Returns { raw, smooth } — both are refs with { x, y }.
 * raw    = exact mouse position normalized -1 to +1
 * smooth = lerped version for camera drift
 */
export function useMouse() {
  const raw    = useRef({ x: 0, y: 0 })
  const smooth = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      raw.current.x =  (e.clientX / window.innerWidth  - 0.5) * 2
      raw.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)

    let rafId
    const tick = () => {
      smooth.current.x = lerp(smooth.current.x, raw.current.x, 0.06)
      smooth.current.y = lerp(smooth.current.y, raw.current.y, 0.06)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return { raw, smooth }
}
