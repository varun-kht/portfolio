// src/experience/Experience.jsx  — TUNNEL ONLY, no content nodes
import { useEffect, useRef } from 'react'
import { Canvas }            from '@react-three/fiber'
import { AdaptiveDpr }       from '@react-three/drei'
import SceneCamera           from './SceneCamera'
import Portal                from './Portal'
import Tunnel                from './Tunnel'
import Stars                 from './environment/Stars'
import VoidFog               from './environment/VoidFog'
import AmbientParticles      from './environment/AmbientParticles'
import { HelixRay }          from './rays/HelixRay'
import Convergence           from './finale/Convergence'
import { useScroll }         from '@/hooks/useScroll'
import { useMouse }          from '@/hooks/useMouse'

export default function Experience({ onComplete }) {
  const scrollProgress = useScroll()
  const mouse          = useMouse()
  const calledComplete = useRef(false)

  // Fire onComplete when scroll reaches end
  useEffect(() => {
    let raf
    const check = () => {
      if (scrollProgress.current > 0.97 && !calledComplete.current) {
        calledComplete.current = true
        setTimeout(() => onComplete?.(), 600)
      }
      raf = requestAnimationFrame(check)
    }
    raf = requestAnimationFrame(check)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress, onComplete])

  return (
    <Canvas
      gl={{ antialias:true, alpha:false, powerPreference:'high-performance' }}
      camera={{ fov:70, near:0.01, far:300, position:[0,0,14] }}
      dpr={[1,2]}
      style={{ position:'fixed', inset:0 }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={['#020508']} />
      <VoidFog />
      <SceneCamera scrollProgress={scrollProgress} mouse={mouse.smooth} />
      <Stars />
      <AmbientParticles />
      <Portal />
      <Tunnel />
      <HelixRay phase={0}       color="#7b8fff" scrollProgress={scrollProgress} />
      <HelixRay phase={Math.PI} color="#5dcaa5" scrollProgress={scrollProgress} />
      <Convergence scrollProgress={scrollProgress} />
    </Canvas>
  )
}
