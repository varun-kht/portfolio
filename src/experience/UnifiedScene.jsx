// src/experience/UnifiedScene.jsx
// Single Canvas — entire scroll experience in one 3D world
// Background transitions through 3 zones:
//   Zone 0 (landing/approach): Deep navy with atmospheric haze — creates depth for the fly-in
//   Zone 1 (cubes):            Deep space dark — minimal, focused on the cubes
//   Zone 2 (pre-portal):       Deep indigo/void — transitioning to tunnel
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'

import UnifiedCamera, { TUNNEL_MOUTH_Y, PLATFORM_Y } from './UnifiedCamera'
import Centerpiece from './landing/Centerpiece'
import ProjectCubes from './landing/ProjectCubes'
import PortalEntrance from './landing/PortalEntrance'
import { HelixRay } from './rays/HelixRay'
import TunnelRings from './tunnel/TunnelRings'
import AmbientParticles from './environment/AmbientParticles'
import Stars from './environment/Stars'
import PortalRings from './portal/PortalRings'
import PlatformBase from './platform/PlatformBase'
import ParticleSocial from './platform/ParticleSocial'
import LandingEnvironment from './environment/LandingEnvironment'

// ── Zone definitions ──────────────────────────────────────────────────────────
// Landing / approach  → p = 0.00 → 0.42
// Cube zone           → p = 0.42 → 0.60
// Pre-portal          → p = 0.60 → entering tunnel (≈0.75)
const ZONE_COLORS = {
  landing:   { bg: new THREE.Color('#0b1020'), fog: new THREE.Color('#0e1530'), fogDensity: 0.006 },
  cubes:     { bg: new THREE.Color('#020508'), fog: new THREE.Color('#020508'), fogDensity: 0.012 },
  prePortal: { bg: new THREE.Color('#03060e'), fog: new THREE.Color('#03060e'), fogDensity: 0.022 },
  tunnel:    { bg: new THREE.Color('#010305'), fog: new THREE.Color('#010305'), fogDensity: 0.045 },
  platform:  { bg: new THREE.Color('#020508'), fog: new THREE.Color('#020508'), fogDensity: 0.014 },
}

// ── Dynamic zone background + fog ────────────────────────────────────────────
function ZoneAtmosphere({ scrollProgress }) {
  const currentBg  = useRef(new THREE.Color('#0b1020'))
  const currentFog = useRef(new THREE.Color('#0e1530'))
  const currentDensity = useRef(0.006)

  useFrame(({ scene }) => {
    if (!scene.fog) return
    const p = scrollProgress.current

    let zone
    if (p < 0.42)      zone = ZONE_COLORS.landing
    else if (p < 0.58) zone = ZONE_COLORS.cubes
    else if (p < 0.72) zone = ZONE_COLORS.prePortal
    else if (p < 0.90) zone = ZONE_COLORS.tunnel
    else               zone = ZONE_COLORS.platform

    const speed = 0.015
    currentBg.current.lerp(zone.bg, speed)
    currentFog.current.lerp(zone.fog, speed)
    currentDensity.current = THREE.MathUtils.lerp(currentDensity.current, zone.fogDensity, speed)

    scene.background = currentBg.current
    scene.fog.color.copy(currentFog.current)
    scene.fog.density = currentDensity.current
  })

  return <fogExp2 attach="fog" args={['#0e1530', 0.006]} />
}

function SceneContent({ scrollProgress, mouse, onProjectClick, activeSocial }) {
  const landingEnvRef = useRef()

  useFrame(() => {
    if (landingEnvRef.current) {
      // Hide the environment when we drop into the cube zone (p >= 0.45)
      landingEnvRef.current.visible = scrollProgress.current < 0.45
    }
  })

  return (
    <>
      <color attach="background" args={['#0b1020']} />

      <ZoneAtmosphere scrollProgress={scrollProgress} />
      <UnifiedCamera scrollProgress={scrollProgress} mouse={mouse} />

      {/* Soft cinematic lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 8, 4]}   intensity={0.5}  color="#e8eeff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.25} color="#4455aa" />

      <Stars />

      {/* ── ZONE 0: Landing ─────────────────────────────────────────────── */}
      <group ref={landingEnvRef}>
        <LandingEnvironment />
      </group>

      <Centerpiece />
      <ProjectCubes onProjectClick={onProjectClick} scrollProgress={scrollProgress} />

      {/* ── ZONE 1 + 2: Portal + Tunnel ─────────────────────────────────── */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, TUNNEL_MOUTH_Y, 0]}>
        <PortalEntrance scrollProgress={scrollProgress} />
        <PortalRings />
        <HelixRay phase={0}       color="#7b8fff" scrollProgress={scrollProgress} />
        <HelixRay phase={Math.PI} color="#5dcaa5" scrollProgress={scrollProgress} />
        <TunnelRings />
        <AmbientParticles />
      </group>

      {/* ── ZONE 3: Platform ─────────────────────────────────────────────── */}
      <group position={[0, PLATFORM_Y, 0]}>
        <pointLight position={[0, 6, 0]}  intensity={4}   color="#7b8fff" distance={20} />
        <pointLight position={[0, 3, -6]} intensity={2}   color="#5dcaa5" distance={15} />
        <group position={[0, 0, -6]}>
          <PlatformBase />
        </group>
        <ParticleSocial activeSocial={activeSocial} />
      </group>
    </>
  )
}

export default function UnifiedScene({ scrollProgress, mouse, onProjectClick, activeSocial }) {
  return (
    <Canvas
      camera={{ fov: 22, near: 0.1, far: 800, position: [8, 22, 55] }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <AdaptiveDpr pixelated />
      <SceneContent
        scrollProgress={scrollProgress}
        mouse={mouse}
        onProjectClick={onProjectClick}
        activeSocial={activeSocial}
      />
    </Canvas>
  )
}
