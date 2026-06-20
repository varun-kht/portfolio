// src/experience/landing/LandingFog.jsx
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function LandingFog() {
  const { scene } = useThree()
  useEffect(() => {
    scene.fog = new THREE.FogExp2(0x04060f, 0.022)
    return () => { scene.fog = null }
  }, [scene])
  return null
}
