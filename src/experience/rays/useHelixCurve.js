// src/experience/rays/useHelixCurve.js
// ── Builds and memoizes helix curve geometry ──────────────
import { useMemo } from 'react'
import * as THREE from 'three'
import { buildHelixCurve, POINTS_PER_RAY } from '@/utils/helix'

/**
 * Returns { curve, points, geometry } for a helix ray.
 * Memoized so it only recomputes when phase changes.
 *
 * @param {number} phase - 0 for sine ray, Math.PI for cosine ray
 */
export function useHelixCurve(phase = 0) {
  return useMemo(() => {
    const curve    = buildHelixCurve(phase)
    const points   = curve.getPoints(POINTS_PER_RAY)
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    return { curve, points, geometry }
  }, [phase])
}
