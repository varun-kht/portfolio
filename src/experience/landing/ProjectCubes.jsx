// src/experience/landing/ProjectCubes.jsx
import { useRef, useState, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PROJECTS } from '@/data/projects'

function ProjectCube({ project, position, index, onClick }) {
  const meshRef  = useRef()
  const glowRef  = useRef()
  const [hovered, setHovered] = useState(false)
  const baseY = position[1]

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!meshRef.current) return
    // Float up/down
    meshRef.current.position.y = baseY + Math.sin(t * 0.6 + index * 1.2) * 0.25
    // Slow tumble
    meshRef.current.rotation.x += 0.003
    meshRef.current.rotation.y += 0.005
    // Glow pulse on hover
    if (glowRef.current) {
      const target = hovered ? 0.18 : 0.07
      glowRef.current.material.opacity += (target - glowRef.current.material.opacity) * 0.08
      glowRef.current.scale.setScalar(hovered ? 1.4 : 1.1)
    }
  })

  return (
    <group position={position}>
      {/* Glow halo */}
      <mesh ref={glowRef}>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshBasicMaterial
          color={project.color}
          transparent opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>

      {/* The cube */}
      <mesh
        ref={meshRef}
        onClick={() => onClick(project)}
        onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'none' }}
      >
        <boxGeometry args={[0.75, 0.75, 0.75]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : '#1a1f3a'}
          emissive={project.color}
          emissiveIntensity={hovered ? 0.6 : 0.15}
          transparent
          opacity={hovered ? 0.95 : 0.75}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={meshRef} position={[0,0,0]}>
        <boxGeometry args={[0.76, 0.76, 0.76]} />
        <meshBasicMaterial
          color={project.color}
          wireframe transparent
          opacity={hovered ? 0.6 : 0.2}
        />
      </mesh>
    </group>
  )
}

export default function ProjectCubes({ onProjectClick }) {
  const positions = useMemo(() => [
    [-4.5,  0.5, -1],
    [-2.5, -0.5, -3],
    [ 3.0,  1.0, -2],
    [ 5.0, -0.2, -1],
    [ 1.5,  0.8,  1],
    [-1.0, -0.8,  2],
  ], [])

  return (
    <group>
      {PROJECTS.map((p, i) => (
        <ProjectCube
          key={p.id}
          project={p}
          position={positions[i % positions.length]}
          index={i}
          onClick={onProjectClick}
        />
      ))}
    </group>
  )
}
