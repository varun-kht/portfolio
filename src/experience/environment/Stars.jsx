// src/experience/environment/Stars.jsx
// ── Ambient starfield in the void ────────────────────────
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const STAR_COUNT = 2500

export default function Stars() {
  const ref = useRef()

  const geometry = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3)
    for (let i = 0; i < STAR_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 400
      positions[i * 3 + 1] = (Math.random() - 0.5) * 400
      positions[i * 3 + 2] = (Math.random() - 0.5) * 400
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame(({ camera }) => {
    if (!ref.current) return
    // Stars follow the camera so they never run out
    ref.current.position.copy(camera.position)
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#a0b0ff"
        size={0.15}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
