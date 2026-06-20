// src/text/useVariableFont.js
// ── Maps cursor proximity to font weight axis ─────────────
import { useEffect, useRef, useState } from 'react'
import { map, clamp, lerp } from '@/utils/math'

/**
 * Tracks cursor proximity to a DOM element and returns
 * a font weight value between min and max.
 *
 * @param {ref}    elementRef - ref to the word element
 * @param {object} options    - { min, max, radius }
 * @returns {number} font weight
 */
export function useVariableFont(elementRef, { min = 300, max = 700, radius = 100 } = {}) {
  const [weight, setWeight] = useState(min)
  const currentWeight = useRef(min)

  useEffect(() => {
    const onMove = (e) => {
      if (!elementRef.current) return

      const rect  = elementRef.current.getBoundingClientRect()
      const cx    = rect.left + rect.width  / 2
      const cy    = rect.top  + rect.height / 2
      const dist  = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2)

      const targetWeight = map(dist, 0, radius, max, min)
      currentWeight.current = lerp(currentWeight.current, clamp(targetWeight, min, max), 0.15)

      setWeight(Math.round(currentWeight.current))
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [elementRef, min, max, radius])

  return weight
}
