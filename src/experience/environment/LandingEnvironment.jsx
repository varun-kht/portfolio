// src/experience/environment/LandingEnvironment.jsx
// ── Floating Islands in a Cosmic Void ────────────────────────────────────────
// Visible during the landing/approach phase (camera above cube zone)
// Dark rock platforms at various depths, with blue-purple underglow and ruins
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ── Island catalogue ──────────────────────────────────────────────────────────
// Each entry: position, scale (x/y/z), whether it has ruins, light color
const ISLANDS = [
  { p: [-13, -5,  -7],  s: [5.5, 1.4, 4.0], r: true,  c: '#1828cc' },
  { p: [ 11, -4, -11],  s: [3.5, 1.0, 2.8], r: false, c: '#1020aa' },
  { p: [ -9, -8,  -5],  s: [2.2, 0.8, 2.0], r: false, c: '#18208a' },
  { p: [ 17, -7, -18],  s: [7.0, 1.8, 5.5], r: true,  c: '#1020b0' },
  { p: [-19, -3, -20],  s: [4.5, 1.2, 3.5], r: true,  c: '#1828b8' },
  { p: [  7, -11, -4],  s: [2.8, 0.9, 2.2], r: false, c: '#2030c0' },
  { p: [ -6, -13, -14], s: [4.0, 1.1, 3.2], r: true,  c: '#1020a0' },
  { p: [ 26, -6, -26],  s: [8.0, 2.0, 6.0], r: true,  c: '#0818b0' },
  { p: [-15, -9, -16],  s: [3.0, 0.9, 2.4], r: false, c: '#1820a0' },
  { p: [  4, -15, -10], s: [3.6, 1.1, 2.8], r: true,  c: '#2028b0' },
  { p: [-28, -4, -14],  s: [5.0, 1.3, 4.0], r: false, c: '#1020a8' },
  { p: [ 20, -10, -10], s: [4.0, 1.2, 3.0], r: false, c: '#1828c0' },
]

// ── Ruins on top of some islands ──────────────────────────────────────────────
function Ruins({ color }) {
  const positions = useMemo(() => [
    [-0.6,  0.7,  -0.3],
    [ 0.3,  0.9,   0.4],
    [ 0.7,  0.55, -0.1],
    [-0.2,  0.5,   0.5],
  ], [])

  return (
    <group>
      {positions.map(([x, y, z], i) => {
        const h  = 0.3 + Math.random() * 0.7
        const rx = 0.06 + Math.random() * 0.06
        return (
          <mesh key={i} position={[x, y + h / 2, z]}>
            <cylinderGeometry args={[rx, rx * 1.2, h, 5]} />
            <meshStandardMaterial
              color="#08090f"
              roughness={0.95}
              metalness={0.1}
              emissive={color}
              emissiveIntensity={0.06}
            />
          </mesh>
        )
      })}
      {/* Flat ruin slab */}
      <mesh position={[0.2, 0.55, 0.1]} rotation={[0, 0.4, 0.05]}>
        <boxGeometry args={[0.6, 0.06, 0.35]} />
        <meshStandardMaterial color="#0a0b16" roughness={1} />
      </mesh>
    </group>
  )
}

// ── Sub-rocks scattered on top surface ───────────────────────────────────────
function SubRocks({ seed }) {
  const rocks = useMemo(() => {
    const out = []
    const rng = (o = 0) => Math.abs(Math.sin(seed * 9301 + o * 49297 + 233721)) 
    for (let i = 0; i < 6; i++) {
      out.push({
        p: [(rng(i) - 0.5) * 1.6, 0.45 + rng(i + 10) * 0.25, (rng(i + 20) - 0.5) * 1.2],
        s: 0.08 + rng(i + 30) * 0.18,
      })
    }
    return out
  }, [seed])

  return (
    <>
      {rocks.map((r, i) => (
        <mesh key={i} position={r.p} rotation={[rng(i) * 3, rng(i+1) * 3, rng(i+2) * 3]}>
          <dodecahedronGeometry args={[r.s, 0]} />
          <meshStandardMaterial color="#060810" roughness={1} />
        </mesh>
      ))}
    </>
  )
}

// deterministic rng helper used in SubRocks (module scope)
const rng = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) % 1)

// ── Single floating island ────────────────────────────────────────────────────
function Island({ p, s, r, c, index }) {
  const groupRef = useRef()
  const glowRef  = useRef()

  useFrame(({ clock }) => {
    const t   = clock.getElapsedTime()
    const phi = index * 1.618  // golden angle offset — each island floats differently

    if (groupRef.current) {
      groupRef.current.position.y = p[1] + Math.sin(t * 0.28 + phi) * 0.45
      groupRef.current.rotation.y = Math.sin(t * 0.07 + phi) * 0.04
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.18 + 0.08 * Math.sin(t * 0.6 + phi)
    }
  })

  return (
    <group ref={groupRef} position={p}>
      {/* Main body — flattened dodecahedron for irregular rock silhouette */}
      <mesh scale={s}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#060a12"
          roughness={1}
          metalness={0}
          emissive={c}
          emissiveIntensity={0.04}
        />
      </mesh>

      {/* Flat top cap to close the platform */}
      <mesh position={[0, s[1] * 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[s[0] * 0.55, 8]} />
        <meshStandardMaterial color="#08090f" roughness={1} />
      </mesh>

      {/* Sub rocks on surface */}
      <group scale={s}>
        <SubRocks seed={index} />
      </group>

      {/* Bottom atmospheric glow disc */}
      <mesh ref={glowRef} position={[0, -s[1] * 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[s[0] * 1.1, 32]} />
        <meshBasicMaterial
          color={c}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Bottom edge glow ring */}
      <mesh position={[0, -s[1] * 0.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[s[0] * 0.55, s[0] * 0.62, 40]} />
        <meshBasicMaterial
          color={c}
          transparent opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft point light beneath — creates the underglow */}
      <pointLight
        position={[0, -s[1] * 1.5, 0]}
        intensity={0.9}
        color={c}
        distance={s[0] * 3.5}
      />

      {r && <Ruins color={c} />}
    </group>
  )
}

// ── Floating debris particles ─────────────────────────────────────────────────
function CosmicDebris() {
  const ref = useRef()
  const geo = useMemo(() => {
    const count = 400
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 60
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20 - 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.008
    }
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color="#3040cc"
        size={0.04}
        transparent opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ── Ground fog layer — thick haze at the bottom of the void ──────────────────
function VoidHaze() {
  return (
    <mesh position={[0, -18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[120, 120]} />
      <meshBasicMaterial
        color="#0a1040"
        transparent opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function LandingEnvironment() {
  return (
    <group>
      {ISLANDS.map((cfg, i) => (
        <Island key={i} index={i} {...cfg} />
      ))}
      <CosmicDebris />
      <VoidHaze />

      {/* Wide ambient blue-purple fills the void */}
      <pointLight position={[ 0, -10, -20]} intensity={1.2} color="#1020cc" distance={60} />
      <pointLight position={[-20, -5,  -10]} intensity={0.8} color="#2010bb" distance={50} />
      <pointLight position={[ 20, -8,  -15]} intensity={0.8} color="#0820dd" distance={50} />
    </group>
  )
}
