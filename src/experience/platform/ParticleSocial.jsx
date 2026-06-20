// src/experience/platform/ParticleSocial.jsx
// 3000 particles that morph between social shapes + react to cursor
import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '@/utils/math'

const COUNT = 27270

// ── Shape samplers ──────────────────────────────────────────
function sampleSphere(n) {
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const th = Math.acos(2 * Math.random() - 1)
    const ph = Math.random() * Math.PI * 2
    const r = 2.2 + (Math.random() - 0.5) * 0.3
    a[i * 3] = r * Math.sin(th) * Math.cos(ph)
    a[i * 3 + 1] = r * Math.sin(th) * Math.sin(ph)
    a[i * 3 + 2] = r * Math.cos(th)
  }
  return a
}

function sampleX(n) {
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = (Math.random() - 0.5) * 4.2
    const ns = (Math.random() - 0.5) * 0.18
    const arm = Math.random() < 0.5
    a[i * 3] = t + ns
    a[i * 3 + 1] = arm ? t + ns : -t + ns
    a[i * 3 + 2] = (Math.random() - 0.5) * 0.35
  }
  return a
}

function sampleLinkedIn(n) {
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const side = Math.random()
    const ns = (Math.random() - 0.5) * 0.14
    if (side < 0.45) {
      // "i" bar — left vertical
      a[i * 3] = -1.4 + ns
      a[i * 3 + 1] = (Math.random() - 0.5) * 4 + ns
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.3
    } else if (side < 0.55) {
      // "i" dot
      a[i * 3] = -1.4 + (Math.random() - 0.5) * 0.4
      a[i * 3 + 1] = 2.4 + ns
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.3
    } else {
      // "n" — right bar + curve
      const t = Math.random()
      const cx = 0.4 + t * 0.9 + ns
      const cy = -2 + t * 4 + ns
      a[i * 3] = cx
      a[i * 3 + 1] = cy
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.3
    }
  }
  return a
}

function sampleGithub(n) {
  // Circle + notch (simplified octocat head)
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const angle = Math.random() * Math.PI * 2
    const inOut = Math.random()
    if (inOut < 0.7) {
      // Outer ring
      const r = 2.1 + (Math.random() - 0.5) * 0.3
      a[i * 3] = Math.cos(angle) * r
      a[i * 3 + 1] = Math.sin(angle) * r
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.5
    } else {
      // Inner filled sphere
      const r = Math.random() * 1.5
      a[i * 3] = Math.cos(angle) * r
      a[i * 3 + 1] = Math.sin(angle) * r
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.4
    }
  }
  return a
}

function sampleEmail(n) {
  const a = new Float32Array(n * 3)
  const W = 4, H = 2.8
  for (let i = 0; i < n; i++) {
    const which = Math.random()
    const ns = (Math.random() - 0.5) * 0.12
    if (which < 0.3) {
      // Top/bottom edges
      const side = Math.random() < 0.5
      a[i * 3] = (Math.random() - 0.5) * W + ns
      a[i * 3 + 1] = side ? H / 2 + ns : -H / 2 + ns
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.2
    } else if (which < 0.5) {
      // Side edges
      const side = Math.random() < 0.5
      a[i * 3] = side ? W / 2 + ns : -W / 2 + ns
      a[i * 3 + 1] = (Math.random() - 0.5) * H + ns
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.2
    } else {
      // V chevron inside
      const t = Math.random()
      const lR = Math.random() < 0.5
      a[i * 3] = lR ? -W / 2 + t * W / 2 + ns : t * W / 2 + ns
      a[i * 3 + 1] = lR ? H / 2 - t * H + ns : -H / 2 + t * H + ns
      a[i * 3 + 2] = (Math.random() - 0.5) * 0.2
    }
  }
  return a
}

const SHAPES = {
  github: sampleGithub,
  linkedin: sampleLinkedIn,
  x: sampleX,
  email: sampleEmail,
}

const COLORS = {
  github: new THREE.Color('#c0c0c0'),
  linkedin: new THREE.Color('#7b8fff'),
  x: new THREE.Color('#ffffff'),
  email: new THREE.Color('#5dcaa5'),
}

export default function ParticleSocial({ activeSocial }) {
  const pointsRef = useRef()
  const matRef = useRef()
  const current = useRef(new Float32Array(COUNT * 3))
  const target = useRef(new Float32Array(COUNT * 3))
  const mouseWorld = useRef(new THREE.Vector3())
  const { camera, gl } = useThree()

  // Build initial shape
  useEffect(() => {
    const fn = SHAPES[activeSocial] || sampleX
    const pts = fn(COUNT)
    target.current.set(pts)
    // Teleport on first load
    current.current.set(pts)
  }, [])

  // On social change — set new targets (smooth morph)
  useEffect(() => {
    const fn = SHAPES[activeSocial] || sampleX
    target.current.set(fn(COUNT))
    if (matRef.current) {
      matRef.current.color = COLORS[activeSocial] || new THREE.Color('#ffffff')
    }
  }, [activeSocial])

  // Track mouse in world space
  useEffect(() => {
    const onMove = (e) => {
      const rect = gl.domElement.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      const v = new THREE.Vector3(nx * 5, ny * 4, 0)
      mouseWorld.current.copy(v)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [gl])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(COUNT * 3) // zeros
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])

  useFrame(({ clock }) => {
    const pos = pointsRef.current?.geometry.attributes.position
    if (!pos) return
    const t = clock.getElapsedTime()
    const mx = mouseWorld.current.x
    const my = mouseWorld.current.y

    for (let i = 0; i < COUNT; i++) {
      const ti = i * 3
      // Lerp toward target
      current.current[ti] = lerp(current.current[ti], target.current[ti], 0.04)
      current.current[ti + 1] = lerp(current.current[ti + 1], target.current[ti + 1], 0.04)
      current.current[ti + 2] = lerp(current.current[ti + 2], target.current[ti + 2], 0.04)

      // Cursor repulsion
      const dx = current.current[ti] - mx
      const dy = current.current[ti + 1] - my
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 1.8) {
        const force = (1.8 - dist) / 1.8 * 0.12
        current.current[ti] += (dx / dist) * force
        current.current[ti + 1] += (dy / dist) * force
      }

      // Subtle ambient drift
      const drift = 0.008
      current.current[ti] += Math.sin(t * 0.5 + i * 0.07) * drift
      current.current[ti + 1] += Math.cos(t * 0.4 + i * 0.09) * drift

      pos.array[ti] = current.current[ti]
      pos.array[ti + 1] = current.current[ti + 1]
      pos.array[ti + 2] = current.current[ti + 2]
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        ref={matRef}
        color={COLORS[activeSocial] || '#ffffff'}
        size={0.045}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
