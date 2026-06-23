// src/utils/helix.js
import * as THREE from 'three'

export const TUNNEL_START_Z = 0   // local coords inside rotated group
export const TUNNEL_LENGTH = 118
export const TUNNEL_RADIUS = 3.5
export const HELIX_TURNS = 7
export const POINTS_PER_RAY = 800

export function buildHelixCurve(
  phase = 0,
  turns = HELIX_TURNS,
  length = TUNNEL_LENGTH,
  radius = TUNNEL_RADIUS,
  zStart = TUNNEL_START_Z
) {
  const points = []
  for (let i = 0; i <= POINTS_PER_RAY; i++) {
    const t = i / POINTS_PER_RAY
    const angle = t * turns * Math.PI * 2 + phase
    points.push(new THREE.Vector3(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      zStart + (-t * length)       // ← offset into world
    ))
  }
  return new THREE.CatmullRomCurve3(points)
}

export function getHelixPosition(t, phase = 0, radius = TUNNEL_RADIUS, zStart = TUNNEL_START_Z) {
  const angle = t * HELIX_TURNS * Math.PI * 2 + phase
  return new THREE.Vector3(
    Math.cos(angle) * radius,
    Math.sin(angle) * radius,
    zStart + (-t * TUNNEL_LENGTH)
  )
}