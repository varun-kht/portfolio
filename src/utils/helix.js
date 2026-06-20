// src/utils/helix.js
// ── Helix / tunnel geometry helpers ──────────────────────
import * as THREE from 'three'

export const TUNNEL_LENGTH  = 150   // how long the tunnel is (Z units)
export const TUNNEL_RADIUS  = 5     // radius of the helix
export const HELIX_TURNS    = 7     // how many full rotations the rays make
export const POINTS_PER_RAY = 800   // curve resolution

/**
 * Build a CatmullRom curve for one helix ray.
 * @param {number} phase  - starting angle offset (0 for sine, Math.PI for cosine)
 * @param {number} turns  - number of full rotations
 * @param {number} length - tunnel length in world units
 * @param {number} radius - helix radius
 */
export function buildHelixCurve(
  phase  = 0,
  turns  = HELIX_TURNS,
  length = TUNNEL_LENGTH,
  radius = TUNNEL_RADIUS
) {
  const points = []
  for (let i = 0; i <= POINTS_PER_RAY; i++) {
    const t     = i / POINTS_PER_RAY
    const angle = t * turns * Math.PI * 2 + phase
    const x     = Math.cos(angle) * radius
    const y     = Math.sin(angle) * radius
    const z     = -t * length          // negative Z = into the screen
    points.push(new THREE.Vector3(x, y, z))
  }
  return new THREE.CatmullRomCurve3(points)
}

/**
 * Get a world-space position on the helix at progress t (0–1).
 * Used to place content nodes at intersection points.
 */
export function getHelixPosition(t, phase = 0, radius = TUNNEL_RADIUS) {
  const angle = t * HELIX_TURNS * Math.PI * 2 + phase
  return new THREE.Vector3(
    Math.cos(angle) * radius,
    Math.sin(angle) * radius,
    -t * TUNNEL_LENGTH
  )
}

/**
 * Find the midpoint between the two rays at progress t.
 * This is where content nodes sit.
 */
export function getNodePosition(t) {
  const p1 = getHelixPosition(t, 0)           // ray 1 (sine phase)
  const p2 = getHelixPosition(t, Math.PI)     // ray 2 (cosine phase)
  return new THREE.Vector3(
    (p1.x + p2.x) / 2,
    (p1.y + p2.y) / 2,
    (p1.z + p2.z) / 2
  )
}
