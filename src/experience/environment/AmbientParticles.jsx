// src/experience/environment/AmbientParticles.jsx
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TUNNEL_START_Z, TUNNEL_LENGTH, TUNNEL_RADIUS } from '@/utils/helix'

const COUNT = 300

export default function AmbientParticles() {
  const ref = useRef()

  const { geometry, vel } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3)
    const vel = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2
      const r = Math.random() * TUNNEL_RADIUS * 0.85
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = Math.sin(a) * r
      pos[i * 3 + 2] = TUNNEL_START_Z + (-Math.random() * TUNNEL_LENGTH)
      vel[i * 3] = (Math.random() - 0.5) * 0.005
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.005
      vel[i * 3 + 2] = Math.random() * 0.008
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { geometry: geo, vel }
  }, [])

  useFrame(() => {
    const pos = ref.current?.geometry.attributes.position
    if (!pos) return
    for (let i = 0; i < COUNT; i++) {
      pos.array[i * 3] += vel[i * 3]
      pos.array[i * 3 + 1] += vel[i * 3 + 1]
      pos.array[i * 3 + 2] += vel[i * 3 + 2]
      if (pos.array[i * 3 + 2] > TUNNEL_START_Z + 2)
        pos.array[i * 3 + 2] = TUNNEL_START_Z - TUNNEL_LENGTH
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial color="#6070cc" size={0.06} transparent opacity={0.35}
        sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}