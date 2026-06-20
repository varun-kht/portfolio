// src/experience/environment/VoidFog.jsx
// ── Exponential fog that deepens as you travel ────────────
import { useFrame } from '@react-three/fiber'
import { useRef }   from 'react'
import * as THREE   from 'three'
import { lerp }     from '@/utils/math'

export default function VoidFog() {
  const densityRef = useRef(0.006)

  useFrame(({ scene, camera }) => {
    if (!scene.fog) {
      scene.fog = new THREE.FogExp2(0x020508, densityRef.current)
    }

    // Fog gets denser as you go deeper into the tunnel
    const targetDensity = camera.position.z < 0 ? 0.016 : 0.006
    densityRef.current  = lerp(densityRef.current, targetDensity, 0.02)
    scene.fog.density   = densityRef.current
  })

  return null
}
