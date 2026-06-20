// src/experience/landing/Centerpiece.jsx
// Central glowing crystal dodecahedron — the signal source
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '@/utils/math'

export default function Centerpiece({ mouse }) {
  const groupRef   = useRef()
  const coreRef    = useRef()
  const wireRef    = useRef()
  const haloRef    = useRef()

  // Vertex particles
  const { geo: particleGeo, count } = useMemo(() => {
    const base = new THREE.DodecahedronGeometry(2.2, 0)
    const pos  = base.attributes.position
    const pts  = []
    for (let i = 0; i < pos.count; i++) {
      pts.push(new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)))
    }
    // Add extra random particles around shape
    for (let i = 0; i < 180; i++) {
      const v = new THREE.Vector3(
        (Math.random()-0.5)*6,
        (Math.random()-0.5)*6,
        (Math.random()-0.5)*6
      )
      if (v.length() < 3.5 && v.length() > 1.5) pts.push(v)
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return { geo, count: pts.length }
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!groupRef.current) return
    // Slow breathing rotation
    groupRef.current.rotation.y = t * 0.12 + (mouse?.current?.x || 0) * 0.3
    groupRef.current.rotation.x = Math.sin(t * 0.07) * 0.2 + (mouse?.current?.y || 0) * 0.15

    // Core pulse
    if (coreRef.current) {
      const p = 1 + 0.06 * Math.sin(t * 1.8)
      coreRef.current.scale.setScalar(p)
      coreRef.current.material.opacity = 0.55 + 0.15 * Math.sin(t * 1.4)
    }
    // Halo breathe
    if (haloRef.current) {
      haloRef.current.material.opacity = 0.04 + 0.03 * Math.sin(t * 0.9)
      haloRef.current.scale.setScalar(1 + 0.08 * Math.sin(t * 0.7))
    }
    // Wireframe flicker
    if (wireRef.current) {
      wireRef.current.material.opacity = 0.25 + 0.1 * Math.sin(t * 2.1)
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Solid core */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[2.2, 0]} />
        <meshBasicMaterial color="#7b8fff" transparent opacity={0.55} />
      </mesh>

      {/* Wireframe edges */}
      <mesh ref={wireRef}>
        <dodecahedronGeometry args={[2.22, 0]} />
        <meshBasicMaterial color="#a0aaff" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Outer halo sphere */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial color="#5060cc" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      {/* Vertex + ambient particles */}
      <points geometry={particleGeo}>
        <pointsMaterial
          color="#8899ff"
          size={0.04}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Inner bright core */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>

      {/* Ground glow ring */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0,-2.5,0]}>
        <ringGeometry args={[2, 2.05, 128]} />
        <meshBasicMaterial color="#7b8fff" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0,-2.5,0]}>
        <ringGeometry args={[3.8, 3.82, 128]} />
        <meshBasicMaterial color="#5060aa" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
