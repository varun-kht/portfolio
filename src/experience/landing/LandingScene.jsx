// src/experience/landing/LandingScene.jsx
import { useFrame } from '@react-three/fiber'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, Environment } from '@react-three/drei'
import { lerp, smootherstep } from '@/utils/math'
import Centerpiece from './Centerpiece'
import ProjectCubes from './ProjectCubes'
import PortalEntrance from './PortalEntrance'
import LandingStars from './LandingStars'
import LandingFog from './LandingFog'

// Camera travels Y: 1.5 → -36 as scroll goes 0 → 1
function LandingCamera({ scrollProgress }) {
  useFrame(({ camera }) => {
    const targetY = lerp(1.5, -36, smootherstep(0, 1, scrollProgress))
    camera.position.y += (targetY - camera.position.y) * 0.07
    camera.position.x += (0 - camera.position.x) * 0.04
    camera.lookAt(0, camera.position.y - 1.5, -2)
  })
  return null
}

export default function LandingScene({ onProjectClick, scrollProgress }) {
  return (
    <Canvas
      camera={{ fov: 55, near: 0.1, far: 500, position: [0, 1.5, 10] }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={['#04060f']} />
      <LandingFog />
      <LandingStars />
      <LandingCamera scrollProgress={scrollProgress} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#6070cc" />
      <directionalLight position={[0, -1, 3]} intensity={0.8} color="#8090ff" />
      <Environment preset="city" />

      <Centerpiece />
      <ProjectCubes onProjectClick={onProjectClick} />
      <PortalEntrance scrollProgress={scrollProgress} />
    </Canvas>
  )
}