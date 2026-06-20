// src/experience/rays/HelixRay.jsx  — BOLDER rays
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useHelixCurve } from './useHelixCurve'
import { createRayMaterial } from './RayMaterial'

export function HelixRay({ phase = 0, color = '#7b8fff', scrollProgress }) {
  const { geometry } = useHelixCurve(phase)

  // Three glow layers: outer soft → mid → core bright
  const mats = useMemo(() => [
    createRayMaterial(color, 0.06),   // outermost soft bloom
    createRayMaterial(color, 0.14),   // mid glow
    createRayMaterial(color, 0.35),   // inner glow
    createRayMaterial(color, 0.95),   // core
  ], [color])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const p = scrollProgress.current
    mats.forEach(m => {
      m.uniforms.uTime.value = t
      m.uniforms.uProgress.value = p
    })
  })

  // Scales for each glow layer (wider = softer glow)
  const scales = [3, 2, 1.015, 1.0]

  return (
    <group>
      {mats.map((mat, i) => (
        <line key={i} geometry={geometry} scale={[scales[i], scales[i], 1]}>
          <primitive object={mat} attach="material" />
        </line>
      ))}
    </group>
  )
}
