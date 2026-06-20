// src/experience/nodes/ContentNode.jsx
// ── All content nodes placed along the tunnel ─────────────
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import NodeGlow      from './NodeGlow'
import NodeParticles from './NodeParticles'
import { getNodePosition } from '@/utils/helix'
import { TUNNEL_LENGTH }   from '@/utils/helix'
import { smoothstep }      from '@/utils/math'

const TRIGGER_DISTANCE = 10  // world units

// Single node mesh
function Node({ section, scrollProgress, onActivate, onDeactivate }) {
  const groupRef   = useRef()
  const coreRef    = useRef()
  const proximity  = useRef(0)
  const wasActive  = useRef(false)

  const position = getNodePosition(section.t)

  useFrame(({ camera, clock }) => {
    if (!groupRef.current) return

    const t = clock.getElapsedTime()

    // Distance from camera to node
    const dist = camera.position.distanceTo(groupRef.current.position)

    // Proximity 0–1
    proximity.current = smoothstep(TRIGGER_DISTANCE, 1, dist)

    // Pulse scale
    const pulse = 1 + 0.12 * Math.sin(t * 2.5 + section.t * 10)
    groupRef.current.scale.setScalar(0.5 + proximity.current * 0.8 * pulse)

    // Core sphere opacity
    if (coreRef.current) {
      coreRef.current.material.opacity = 0.4 + proximity.current * 0.6
    }

    // Always face camera (billboard)
    groupRef.current.quaternion.copy(camera.quaternion)

    // Fire callbacks
    const isActive = proximity.current > 0.15
    if (isActive && !wasActive.current) {
      onActivate?.(section)
      wasActive.current = true
    } else if (!isActive && wasActive.current) {
      onDeactivate?.()
      wasActive.current = false
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Glow halo */}
      <NodeGlow color={section.color} />

      {/* Orbiting particles */}
      <NodeParticles color={section.color} proximity={proximity.current} />

      {/* Tiny core sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial
          color={section.color}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.012, 8, 48]} />
        <meshBasicMaterial
          color={section.color}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  )
}

// All nodes
export default function ContentNodes({ sections, scrollProgress, onActivate, onDeactivate }) {
  return (
    <group>
      {sections.map((sec) => (
        <Node
          key={sec.id}
          section={sec}
          scrollProgress={scrollProgress}
          onActivate={onActivate}
          onDeactivate={onDeactivate}
        />
      ))}
    </group>
  )
}
