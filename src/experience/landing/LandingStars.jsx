// src/experience/landing/LandingStars.jsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function LandingStars() {
  const ref = useRef()
  const geo = useMemo(() => {
    const pos = new Float32Array(1800 * 3)
    for (let i = 0; i < 1800; i++) {
      pos[i*3]   = (Math.random()-0.5) * 300
      pos[i*3+1] = (Math.random()-0.5) * 300
      pos[i*3+2] = (Math.random()-0.5) * 300
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])

  useFrame(({ camera }) => {
    if (ref.current) ref.current.position.copy(camera.position)
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#8899cc" size={0.12} transparent opacity={0.4} sizeAttenuation depthWrite={false} />
    </points>
  )
}
