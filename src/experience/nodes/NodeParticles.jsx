// src/experience/nodes/NodeParticles.jsx
// ── Particle burst around a content node ──────────────────
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import particleFrag from '@/shaders/particle.frag.glsl'

const PARTICLE_COUNT = 60

export default function NodeParticles({ color = '#7b8fff', proximity = 0 }) {
  const pointsRef = useRef()
  const matRef    = useRef()

  // Generate random offsets once
  const { positions, speeds, radii } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const speeds    = new Float32Array(PARTICLE_COUNT)
    const radii     = new Float32Array(PARTICLE_COUNT)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 1.5 + Math.random() * 2.5

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      speeds[i] = 0.3 + Math.random() * 0.7
      radii[i]  = r
    }
    return { positions, speeds, radii }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return geo
  }, [positions])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (matRef.current) {
      matRef.current.uniforms.uOpacity.value = proximity * 0.6
    }

    // Orbit particles slowly around the node
    const pos = pointsRef.current?.geometry.attributes.position
    if (!pos) return

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const speed = speeds[i]
      const r     = radii[i]
      const theta = t * speed * 0.4 + i * 0.5
      const phi   = t * speed * 0.2 + i * 0.3

      pos.array[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos.array[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos.array[i * 3 + 2] = r * Math.cos(phi) * 0.4  // flatten Z slightly
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={`void main() { gl_PointSize = 2.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={particleFrag}
        uniforms={{
          uColor:   { value: new THREE.Color(color) },
          uOpacity: { value: 0 },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
