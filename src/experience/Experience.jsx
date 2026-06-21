// src/experience/Experience.jsx
import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import SceneCamera from './SceneCamera'
import Portal from './Portal'
import Tunnel from './Tunnel'
import Stars from './environment/Stars'
import VoidFog from './environment/VoidFog'
import AmbientParticles from './environment/AmbientParticles'
import { HelixRay } from './rays/HelixRay'
import Convergence from './finale/Convergence'
import { useScroll } from '@/hooks/useScroll'
import { useMouse } from '@/hooks/useMouse'

export default function Experience({ onComplete, autoReverse = false }) {
  const mouse = useMouse()
  const scrollProgress = useScroll()
  const autoProgress = useRef(1)
  const calledComplete = useRef(false)

  // ── Auto-reverse: camera flies back 1→0 automatically ─────
  useEffect(() => {
    if (!autoReverse) return
    calledComplete.current = false
    const duration = 3200
    const start = Date.now()

    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / duration)
      autoProgress.current = Math.max(0, 1 - t)
      if (t < 1) {
        requestAnimationFrame(tick)
      } else if (!calledComplete.current) {
        calledComplete.current = true
        setTimeout(() => onComplete?.(), 400)
      }
    }
    requestAnimationFrame(tick)
  }, [autoReverse, onComplete])

  // ── Forward: check for scroll end ─────────────────────────
  useEffect(() => {
    if (autoReverse) return
    calledComplete.current = false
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
  }, [scrollProgress, onComplete, autoReverse])

  // Use autoProgress when reversing, scrollProgress when going forward
  const effectiveProgress = autoReverse ? autoProgress : scrollProgress

  return (
    <Canvas
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ fov: 70, near: 0.01, far: 300, position: [0, 0, 14] }}
      dpr={[1, 2]}
      style={{ position: 'fixed', inset: 0 }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={['#020508']} />
      <VoidFog />
      <SceneCamera scrollProgress={effectiveProgress} mouse={mouse.smooth} />
      <Stars />
      <AmbientParticles />
      <Portal />
      <Tunnel />
      <HelixRay phase={0} color="#7b8fff" scrollProgress={effectiveProgress} />
      <HelixRay phase={Math.PI} color="#5dcaa5" scrollProgress={effectiveProgress} />
      <Convergence scrollProgress={effectiveProgress} />
    </Canvas>
  )
}