// src/experience/platform/PlatformBase.jsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function PlatformBase() {
  const glowRef = useRef()
  useFrame(({ clock }) => {
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.12 + 0.05 * Math.sin(clock.getElapsedTime() * 0.8)
    }
  })
  return (
    <group position={[0, -3.5, 0]}>
      {/* Main disc */}
      <mesh rotation={[-Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[7, 7, 0.15, 80]} />
        <meshStandardMaterial color="#080c18" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Inner glow ring */}
      <mesh ref={glowRef} rotation={[-Math.PI/2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[2.5, 2.52, 128]} />
        <meshBasicMaterial color="#7b8fff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.09, 0]}>
        <ringGeometry args={[6.8, 6.82, 128]} />
        <meshBasicMaterial color="#5060aa" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>

      {/* Ambient floor glow plane */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.08, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial color="#0a0f2a" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}
