// src/experience/landing/Centerpiece.jsx
// Central glowing crystal dodecahedron — the signal source
// Hover any face: shows edge distances as small floating numbers directly on edges (Igloo style)
import { useRef, useMemo, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const RADIUS = 2.2

export default function Centerpiece({ mouse }) {
  const groupRef = useRef()
  const coreRef  = useRef()
  const wireRef  = useRef()
  const haloRef  = useRef()

  // 3 edge midpoints + distances for the currently hovered face
  const [edgeLabels, setEdgeLabels] = useState(null)

  // Non-indexed so face.a/b/c map directly into position buffer
  const solidGeo = useMemo(() => {
    const g = new THREE.DodecahedronGeometry(RADIUS, 0)
    return g.toNonIndexed()
  }, [])

  // Vertex particles
  const particleGeo = useMemo(() => {
    const base = new THREE.DodecahedronGeometry(RADIUS, 0)
    const pos  = base.attributes.position
    const pts  = []
    for (let i = 0; i < pos.count; i++) {
      pts.push(new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)))
    }
    for (let i = 0; i < 180; i++) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6
      )
      if (v.length() < 3.5 && v.length() > 1.5) pts.push(v)
    }
    base.dispose()
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  const onPointerMove = useCallback((e) => {
    e.stopPropagation()
    const face = e.face
    const geo  = e.object.geometry
    if (!face || !geo) return

    const pos = geo.attributes.position

    const va = new THREE.Vector3(pos.getX(face.a), pos.getY(face.a), pos.getZ(face.a))
    const vb = new THREE.Vector3(pos.getX(face.b), pos.getY(face.b), pos.getZ(face.b))
    const vc = new THREE.Vector3(pos.getX(face.c), pos.getY(face.c), pos.getZ(face.c))

    // Transform intersection point to local space of the mesh
    const localPt = e.object.worldToLocal(e.point.clone())

    // Edge midpoints (local space)
    const mAB = va.clone().add(vb).multiplyScalar(0.5)
    const mBC = vb.clone().add(vc).multiplyScalar(0.5)
    const mCA = vc.clone().add(va).multiplyScalar(0.5)

    // Distances from pointer to each vertex and edge midpoint
    const candidates = [
      { dist: localPt.distanceTo(va), len: va.distanceTo(vb).toFixed(1), localPos: va },
      { dist: localPt.distanceTo(vb), len: vb.distanceTo(vc).toFixed(1), localPos: vb },
      { dist: localPt.distanceTo(vc), len: vc.distanceTo(va).toFixed(1), localPos: vc },
      { dist: localPt.distanceTo(mAB), len: va.distanceTo(vb).toFixed(1), localPos: mAB },
      { dist: localPt.distanceTo(mBC), len: vb.distanceTo(vc).toFixed(1), localPos: mBC },
      { dist: localPt.distanceTo(mCA), len: vc.distanceTo(va).toFixed(1), localPos: mCA },
    ]

    // Pick the nearest one
    const nearest = candidates.reduce((a, b) => a.dist < b.dist ? a : b)

    // Convert to world space for Html positioning
    const worldPos = nearest.localPos.clone().applyMatrix4(e.object.matrixWorld)

    setEdgeLabels([{ pos: [worldPos.x, worldPos.y, worldPos.z], val: nearest.len }])
  }, [])

  const onPointerLeave = useCallback(() => setEdgeLabels(null), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!groupRef.current) return
    groupRef.current.rotation.y = t * 0.12 + (mouse?.current?.x || 0) * 0.3
    groupRef.current.rotation.x = Math.sin(t * 0.07) * 0.2 + (mouse?.current?.y || 0) * 0.15

    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + 0.06 * Math.sin(t * 1.8))
      coreRef.current.material.opacity = 0.55 + 0.15 * Math.sin(t * 1.4)
    }
    if (haloRef.current) {
      haloRef.current.material.opacity = 0.04 + 0.03 * Math.sin(t * 0.9)
      haloRef.current.scale.setScalar(1 + 0.08 * Math.sin(t * 0.7))
    }
    if (wireRef.current) {
      wireRef.current.material.opacity = 0.25 + 0.1 * Math.sin(t * 2.1)
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Interactive solid core */}
      <mesh
        ref={coreRef}
        geometry={solidGeo}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <meshBasicMaterial color="#7b8fff" transparent opacity={0.55} />
      </mesh>

      {/* Wireframe */}
      <mesh ref={wireRef}>
        <dodecahedronGeometry args={[RADIUS * 1.005, 0]} />
        <meshBasicMaterial color="#a0aaff" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Outer halo sphere */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial color="#5060cc" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      {/* Particles */}
      <points geometry={particleGeo}>
        <pointsMaterial
          color="#8899ff" size={0.04}
          transparent opacity={0.7}
          sizeAttenuation depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Inner bright core */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>

      {/* ── Igloo-style edge distance numbers ─────────────────────────────── */}
      {/* One small number floating at each edge midpoint — no box, no border */}
      {edgeLabels && edgeLabels.map((lbl, i) => (
        <Html
          key={i}
          position={lbl.pos}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
          distanceFactor={14}
          zIndexRange={[100, 0]}
        >
          <span style={{
            fontFamily: 'Courier New, monospace',
            fontSize: '11px',
            fontWeight: '600',
            color: 'rgba(200, 215, 255, 0.92)',
            textShadow: '0 0 8px rgba(120, 140, 255, 0.7)',
            letterSpacing: '1px',
            // No background, no border — just the number floating in space
          }}>
            {lbl.val}
          </span>
        </Html>
      ))}
    </group>
  )
}
