// src/experience/finale/Convergence.jsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TUNNEL_START_Z, TUNNEL_LENGTH } from '@/utils/helix'
import { smoothstep, lerp } from '@/utils/math'

const Z = TUNNEL_START_Z - TUNNEL_LENGTH - 6   // ≈ -161

export default function Convergence({ scrollProgress }) {
  const groupRef = useRef()
  const coreRef = useRef()
  const sc = useRef(0)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const fp = smoothstep(0.88, 1.0, scrollProgress.current)
    sc.current = lerp(sc.current, fp, 0.04)

    if (groupRef.current) {
      groupRef.current.scale.setScalar(sc.current)
      groupRef.current.rotation.y += 0.005
    }
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + 0.2 * Math.sin(t * 4))
      coreRef.current.material.opacity = 0.7 * fp
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, Z]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#8080ff" transparent opacity={0.05} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(a) * 5, Math.sin(a) * 5, 0),
        ])
        return <line key={i} geometry={geo}>
          <lineBasicMaterial color="#5060aa" transparent opacity={0.12} />
        </line>
      })}
    </group>
  )
}