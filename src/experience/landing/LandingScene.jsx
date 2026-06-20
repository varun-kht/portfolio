// src/experience/landing/LandingScene.jsx
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import Centerpiece    from './Centerpiece'
import ProjectCubes   from './ProjectCubes'
import Constellation  from './Constellation'
import LandingStars   from './LandingStars'
import LandingFog     from './LandingFog'
import { useMouse }   from '@/hooks/useMouse'

export default function LandingScene({ onProjectClick }) {
  const mouse = useMouse()
  return (
    <Canvas
      camera={{ fov: 60, near: 0.1, far: 500, position: [0, 2, 14] }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{ position:'fixed', inset:0 }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={['#04060f']} />
      <LandingFog />
      <LandingStars />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 4, 0]} intensity={3} color="#7b8fff" distance={30} />
      <Centerpiece mouse={mouse.smooth} />
      <ProjectCubes onProjectClick={onProjectClick} />
      <Constellation />
    </Canvas>
  )
}
