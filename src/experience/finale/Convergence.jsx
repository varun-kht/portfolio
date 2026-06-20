// src/experience/finale/Convergence.jsx
// Rays converge into a bright node — signals the end of the tunnel
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TUNNEL_LENGTH } from '@/utils/helix'
import { smoothstep, lerp } from '@/utils/math'

export default function Convergence({ scrollProgress }) {
  const groupRef = useRef()
  const coreRef  = useRef()
  const haloRef  = useRef()
  const scale    = useRef(0)

  useFrame(({ clock }) => {
    const t   = clock.getElapsedTime()
    const p   = scrollProgress.current
    const fp  = smoothstep(0.88, 1.0, p)
    scale.current = lerp(scale.current, fp, 0.04)

    if (groupRef.current) {
      groupRef.current.scale.setScalar(scale.current)
      groupRef.current.rotation.y += 0.005
    }
    if (coreRef.current) {
      const pulse = 1 + 0.2 * Math.sin(t * 4)
      coreRef.current.scale.setScalar(pulse)
      coreRef.current.material.opacity = 0.7 * fp
    }
    if (haloRef.current) {
      haloRef.current.material.opacity = 0.07 * fp
      haloRef.current.scale.setScalar(1 + 0.12 * Math.sin(t * 1.5))
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -(TUNNEL_LENGTH + 8)]}>
      <mesh ref={haloRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#8080ff" transparent opacity={0} />
      </mesh>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([0,0,0, Math.cos(a)*5, Math.sin(a)*5, 0]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#5060aa" transparent opacity={0.12} />
          </line>
        )
      })}
    </group>
  )
}
