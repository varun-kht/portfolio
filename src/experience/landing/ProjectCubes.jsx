// src/experience/landing/ProjectCubes.jsx
// Cubes drop in one by one as camera scrolls down past them
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { PROJECTS } from '@/data/projects'
import { lerp } from '@/utils/math'

// Ease out back — slight overshoot on landing
const easeOutBack = (x) => {
  const c1 = 1.4, c3 = c1 + 1
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

// Vertical positions — each cube 7.5 units below the previous (50% wider gap)
// First cube 9 units below centerpiece (50% further than original 6)
// Alternating left / right / center
const POSITIONS = [
  [-2.0,  -9,   0],   // cube 1
  [ 2.0, -16.5, 0],   // cube 2
  [-2.0, -24,   0],   // cube 3
  [ 2.0, -31.5, 0],   // cube 4
  [ 0.0, -39,   0],   // cube 5
]

// Trigger when camera is within this many units above the cube's Y
const TRIGGER_OFFSET = 5

function ProjectCube({ project, position, index, onClick, scrollProgress }) {
  const groupRef = useRef()
  const appeared = useRef(false)
  const animP = useRef(0)
  const [hovered, setHovered] = useState(false)

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime()

    // Trigger when camera Y descends to within TRIGGER_OFFSET above this cube
    if (!appeared.current && camera.position.y <= position[1] + TRIGGER_OFFSET) {
      appeared.current = true
    }

    // Run animation progress to 1
    if (appeared.current && animP.current < 1) {
      animP.current = Math.min(1, animP.current + 0.016)
    }

    if (!groupRef.current) return
    const eased = appeared.current ? Math.max(0, easeOutBack(animP.current)) : 0
    const startY = position[1] + 8  // start 8 units above final pos
    const floatY = animP.current >= 1
      ? Math.sin(t * 0.55 + index * 1.3) * 0.15
      : 0

    groupRef.current.position.set(
      position[0],
      lerp(startY, position[1], eased) + floatY,
      position[2]
    )
    groupRef.current.scale.setScalar(Math.max(0.001, eased))

    // Slow tumble once settled
    if (animP.current >= 1) {
      groupRef.current.rotation.x += 0.003
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Main cube */}
      <mesh
        onClick={() => animP.current > 0.8 && onClick(project)}
        onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'none' }}
      >
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : '#0e1230'}
          emissive={project.color}
          emissiveIntensity={hovered ? 0.8 : 0.25}
          transparent opacity={0.92}
          roughness={0.08} metalness={0.9}
        />
      </mesh>

      {/* Wireframe */}
      <mesh>
        <boxGeometry args={[1.21, 1.21, 1.21]} />
        <meshBasicMaterial
          color={project.color} wireframe transparent
          opacity={hovered ? 0.7 : 0.3}
        />
      </mesh>

      {/* Igloo-style label */}
      <Html
        position={index % 2 === 0 ? [1.4, 0.5, 0] : [-1.4, 0.5, 0]}
        distanceFactor={7}
        occlude
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        <div style={{
          fontFamily: 'Courier New, monospace',
          textAlign: index % 2 === 0 ? 'left' : 'right',
          whiteSpace: 'nowrap',
        }}>
          <div style={{
            fontSize: '8px', letterSpacing: '3px',
            color: project.color, textTransform: 'uppercase', marginBottom: '4px',
          }}>
            SIGNAL_{String(index + 1).padStart(2, '0')}
          </div>
          <div style={{
            fontSize: '11px', fontWeight: 'bold',
            color: '#fff', marginBottom: '3px',
          }}>
            {project.title}
          </div>
          <div style={{
            fontSize: '8px', color: 'rgba(255,255,255,0.4)',
            textTransform: 'uppercase', letterSpacing: '1px',
          }}>
            {project.role}
          </div>
          {hovered && (
            <div style={{
              fontSize: '8px', color: project.color,
              marginTop: '5px', letterSpacing: '2px',
            }}>
              [ click to explore ]
            </div>
          )}
        </div>
      </Html>

      {/* Connector line from label to cube */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([
              0, 0, 0,
              index % 2 === 0 ? 1.2 : -1.2, 0.4, 0,
            ]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={project.color} transparent opacity={0.25}
        />
      </line>
    </group>
  )
}

export default function ProjectCubes({ onProjectClick, scrollProgress }) {
  return (
    <group>
      {PROJECTS.map((p, i) => (
        <ProjectCube
          key={p.id}
          project={p}
          position={POSITIONS[i % POSITIONS.length]}
          index={i}
          onClick={onProjectClick}
          scrollProgress={scrollProgress}
        />
      ))}
    </group>
  )
}