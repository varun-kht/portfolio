// src/experience/FullScene.jsx
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import { useMouse } from '@/hooks/useMouse'
import { useUnifiedCamera } from '@/animation/useUnifiedCamera'

import Centerpiece from './landing/Centerpiece'
import ProjectCubesZ from './landing/ProjectCubesZ'
import PortalRings from './portal/PortalRings'
import { HelixRay } from './rays/HelixRay'
import TunnelRings from './tunnel/TunnelRings'
import Stars from './environment/Stars'
import AmbientParticles from './environment/AmbientParticles'
import Convergence from './finale/Convergence'
import PlatformZone from './platform/PlatformZone'

function SceneContent({ scrollProgress, mouse, onProjectClick, activeSocial }) {
    useUnifiedCamera(scrollProgress, mouse)

    return (
        <>
            <Stars />
            <ambientLight intensity={0.28} />
            <directionalLight position={[5, 8, 5]} intensity={1.4} color="#ffffff" />
            <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#6070cc" />
            <directionalLight position={[0, 0, 10]} intensity={0.6} color="#8090ff" />

            {/* ── ZONE 0: Landing  Z = 0 → -24 ─────────────────── */}
            <Centerpiece />
            <ProjectCubesZ onProjectClick={onProjectClick} />

            {/* ── ZONE 1: Portal   Z = -26 → -33 ───────────────── */}
            <PortalRings />

            {/* ── ZONE 2: Tunnel   Z = -37 → -155 ──────────────── */}
            <HelixRay phase={0} color="#7b8fff" scrollProgress={scrollProgress} />
            <HelixRay phase={Math.PI} color="#5dcaa5" scrollProgress={scrollProgress} />
            <TunnelRings />
            <AmbientParticles />

            {/* ── ZONE 3: Platform Z = -163 → -175 ─────────────── */}
            <Convergence scrollProgress={scrollProgress} />
            <PlatformZone activeSocial={activeSocial} />
        </>
    )
}

export default function FullScene({ scrollProgress, onProjectClick, activeSocial }) {
    const mouse = useMouse()

    return (
        <Canvas
            camera={{ fov: 70, near: 0.01, far: 400, position: [0, 0, 15] }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
            style={{ position: 'fixed', inset: 0 }}
        >
            <AdaptiveDpr pixelated />
            <color attach="background" args={['#04060f']} />
            <fog attach="fog" args={['#04060f', 0.007]} type="exp2" />
            <SceneContent
                scrollProgress={scrollProgress}
                mouse={mouse.smooth}
                onProjectClick={onProjectClick}
                activeSocial={activeSocial}
            />
        </Canvas>
    )
}