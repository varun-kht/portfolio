// src/experience/finale/Constellation.jsx
// ── Social link nodes orbiting the convergence point ──────
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SOCIALS } from '@/data/socials'
import { smoothstep, lerp } from '@/utils/math'

const ORBIT_RADIUS = 3.5

function SocialNode({ social, index, totalCount, finaleProgress }) {
  const meshRef = useRef()
  const glowRef = useRef()

  const angle = (index / totalCount) * Math.PI * 2

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!meshRef.current) return

    // Orbit slowly
    const currentAngle = angle + t * 0.15
    const x = Math.cos(currentAngle) * ORBIT_RADIUS
    const y = Math.sin(currentAngle) * ORBIT_RADIUS

    meshRef.current.position.x = x
    meshRef.current.position.y = y

    // Pulse
    const pulse = 1 + 0.15 * Math.sin(t * 2 + index * 1.5)
    meshRef.current.scale.setScalar(finaleProgress * pulse)

    if (glowRef.current) {
      glowRef.current.position.copy(meshRef.current.position)
      glowRef.current.scale.setScalar(finaleProgress * (1.5 + 0.3 * Math.sin(t + index)))
    }
  })

  const color = new THREE.Color(social.color)

  return (
    <group>
      {/* Glow halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial color={social.color} transparent opacity={0.08} />
      </mesh>

      {/* Core node */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={social.color} transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

export default function Constellation({ scrollProgress }) {
  const finaleProgress = useRef(0)

  useFrame(() => {
    finaleProgress.current = smoothstep(0.9, 1.0, scrollProgress.current)
  })

  return (
    <group>
      {SOCIALS.map((social, i) => (
        <SocialNode
          key={social.id}
          social={social}
          index={i}
          totalCount={SOCIALS.length}
          finaleProgress={finaleProgress.current}
        />
      ))}
    </group>
  )
}
