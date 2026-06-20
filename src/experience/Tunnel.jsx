// src/experience/Tunnel.jsx
// ── Invisible guide rings that define the tunnel shape ────
// The tunnel has no walls — only faint rings to hint at the space
import { useMemo } from 'react'
import * as THREE from 'three'
import { TUNNEL_LENGTH, TUNNEL_RADIUS } from '@/utils/helix'

const RING_COUNT = 55

export default function Tunnel() {
  const rings = useMemo(() => {
    return Array.from({ length: RING_COUNT }, (_, i) => {
      const t = i / RING_COUNT
      const z = -t * TUNNEL_LENGTH
      // Vary opacity — denser near the viewer, fainter in distance
      const opacity = 0.03 + 0.04 * Math.sin(i * 0.7)
      return { z, opacity, key: i }
    })
  }, [])

  return (
    <group>
      {rings.map(({ z, opacity, key }) => (
        <mesh key={key} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[TUNNEL_RADIUS, 0.015, 8, 64]} />
          <meshBasicMaterial
            color="#1a2040"
            transparent
            opacity={opacity}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}
