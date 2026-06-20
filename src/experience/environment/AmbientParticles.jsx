// src/experience/environment/AmbientParticles.jsx
// ── Floating dust particles inside the tunnel ─────────────
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TUNNEL_LENGTH, TUNNEL_RADIUS } from '@/utils/helix'

const COUNT = 3000

export default function AmbientParticles() {
  const ref = useRef()

  const { geometry, velocities } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const velocities = new Float32Array(COUNT * 3)

    for (let i = 0; i < COUNT; i++) {
      // Random position inside the tunnel cylinder
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * TUNNEL_RADIUS * 0.85
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = Math.sin(angle) * radius
      positions[i * 3 + 2] = -Math.random() * TUNNEL_LENGTH

      // Slow drift velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.005
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.005
      velocities[i * 3 + 2] = Math.random() * 0.01  // drift forward
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { geometry: geo, velocities }
  }, [])

  useFrame(() => {
    const pos = ref.current?.geometry.attributes.position
    if (!pos) return

    for (let i = 0; i < COUNT; i++) {
      pos.array[i * 3] += velocities[i * 3]
      pos.array[i * 3 + 1] += velocities[i * 3 + 1]
      pos.array[i * 3 + 2] += velocities[i * 3 + 2]

      // Wrap Z — if particle drifts past start, reset to end
      if (pos.array[i * 3 + 2] > 5) {
        pos.array[i * 3 + 2] = -TUNNEL_LENGTH
      }
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#6070cc"
        size={0.06}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
