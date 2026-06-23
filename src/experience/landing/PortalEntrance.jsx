// src/experience/landing/PortalEntrance.jsx
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { lerp, smoothstep } from '@/utils/math'

const RING_RADIUS = 2.45
const SEG_COUNT = 12
const SEG_GAP = 0.18   // radians gap between segments
const SEG_ARC = (Math.PI * 2) / SEG_COUNT - SEG_GAP

// Build one arc segment as a TubeGeometry
function makeArcCurve(startAngle, arcLength, radius) {
    const pts = []
    const steps = 16
    for (let i = 0; i <= steps; i++) {
        const a = startAngle + (i / steps) * arcLength
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0))
    }
    return new THREE.CatmullRomCurve3(pts)
}

// Segment component
function RingSegment({ startAngle, radius, tubeR, color, opacity }) {
    const geo = useMemo(
        () => new THREE.TubeGeometry(makeArcCurve(startAngle, SEG_ARC, radius), 16, tubeR, 8, false),
        [startAngle, radius, tubeR]
    )
    return (
        <mesh geometry={geo}>
            <meshStandardMaterial
                color={color} metalness={0.95} roughness={0.05}
                transparent opacity={opacity}
                emissive={color} emissiveIntensity={0.4}
            />
        </mesh>
    )
}

export default function PortalEntrance({ scrollProgress }) {
    const groupRef = useRef()
    const coreRef = useRef()
    const halo1Ref = useRef()
    const halo2Ref = useRef()
    const flashRef = useRef()
    const innerRingRef = useRef()
    const appeared = useRef(false)
    const animP = useRef(0)

    // Approach: how much the camera has moved toward entering the tunnel
    const p = scrollProgress?.current ?? 0
    const approachP = Math.max(0, Math.min(1, (p - 0.30) / 0.12))
    const labelVisible = p > 0.30 && p < 0.48

    useFrame(({ camera, clock }) => {
        const t = clock.getElapsedTime()

        // Trigger reveal — local position so always visible in the rotated group
        if (!appeared.current) {
          appeared.current = true
        }
        if (appeared.current && animP.current < 1) {
            animP.current = Math.min(1, animP.current + 0.012)
        }

        if (!groupRef.current) return

        // Local position inside the rotated group (no world PORTAL_Y needed)
        groupRef.current.position.set(0, 0, -4)

        // Scale up dramatically as you approach — fills screen then beyond
        const baseScale = animP.current
        const approachScale = lerp(1, 30, Math.pow(approachP, 1.8))
        groupRef.current.scale.setScalar(baseScale * approachScale)

        // Slow rotation — stops as you approach (feels like you're flying into it)
        const rotSpeed = lerp(0.004, 0, approachP)
        groupRef.current.rotation.z += rotSpeed

        // Inner ring counter-rotates
        if (innerRingRef.current) {
            innerRingRef.current.rotation.z -= rotSpeed * 1.5
        }

        // Core glow — intensifies as you approach
        if (coreRef.current) {
            const glowIntensity = smoothstep(0.80, 0.97, scrollProgress)
            coreRef.current.material.opacity = lerp(0.06, 0.95, glowIntensity)
            coreRef.current.material.emissiveIntensity = lerp(0.5, 3, glowIntensity)
        }

        // Outer halo pulse
        if (halo1Ref.current) {
            halo1Ref.current.material.opacity =
                lerp(0.08, 0.6, approachP) * (0.8 + 0.2 * Math.sin(t * 2))
        }
        if (halo2Ref.current) {
            halo2Ref.current.material.opacity =
                lerp(0.04, 0.35, approachP) * (0.7 + 0.3 * Math.sin(t * 1.3))
        }

        // Screen flash as you enter
        if (flashRef.current) {
            flashRef.current.material.opacity = smoothstep(0.93, 0.97, scrollProgress) * 0.9
        }
    })

    if (animP.current <= 0 && !appeared.current) return null

    return (
        <group ref={groupRef} position={[0, 0, -4]}>

            {/* ── Outer segmented ring (main) ───────────────────── */}
            {Array.from({ length: SEG_COUNT }, (_, i) => (
                <RingSegment
                    key={`outer-${i}`}
                    startAngle={(i / SEG_COUNT) * Math.PI * 2 + SEG_GAP / 2}
                    radius={RING_RADIUS}
                    tubeR={0.12}
                    color="#8899cc"
                    opacity={0.95}
                />
            ))}

            {/* ── Mid segmented ring (slightly offset) ─────────── */}
            {Array.from({ length: 10 }, (_, i) => (
                <RingSegment
                    key={`mid-${i}`}
                    startAngle={(i / 10) * Math.PI * 2 + 0.15}
                    radius={RING_RADIUS * 0.78}
                    tubeR={0.07}
                    color="#aabbdd"
                    opacity={0.6}
                />
            ))}

            {/* ── Inner small ring ─────────────────────────────── */}
            <group ref={innerRingRef}>
                {Array.from({ length: 8 }, (_, i) => (
                    <RingSegment
                        key={`inner-${i}`}
                        startAngle={(i / 8) * Math.PI * 2 + 0.2}
                        radius={RING_RADIUS * 0.52}
                        tubeR={0.055}
                        color="#ccddff"
                        opacity={0.5}
                    />
                ))}
            </group>

            {/* ── Outer glow halo (large disc) ─────────────────── */}
            <mesh ref={halo1Ref}>
                <circleGeometry args={[RING_RADIUS * 1.1, 64]} />
                <meshBasicMaterial
                    color="#5577ff" transparent opacity={0.08}
                    side={THREE.DoubleSide} blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* ── Second, larger halo ───────────────────────────── */}
            <mesh ref={halo2Ref}>
                <circleGeometry args={[RING_RADIUS * 1.6, 64]} />
                <meshBasicMaterial
                    color="#3355cc" transparent opacity={0.04}
                    side={THREE.DoubleSide} blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* ── Bright core — intensifies as you approach ─────── */}
            <mesh ref={coreRef}>
                <circleGeometry args={[RING_RADIUS * 0.48, 64]} />
                <meshStandardMaterial
                    color="#ffffff" transparent opacity={0.06}
                    emissive="#8899ff" emissiveIntensity={0.5}
                    side={THREE.DoubleSide} blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* ── Torus glow ring (additive, stacked for bloom) ─── */}
            {[0.25, 0.14, 0.07].map((tubeR, i) => (
                <mesh key={i}>
                    <torusGeometry args={[RING_RADIUS, tubeR, 8, 100]} />
                    <meshBasicMaterial
                        color={i === 0 ? '#7788ff' : '#aabbff'}
                        transparent opacity={i === 0 ? 0.3 : 0.15}
                        blending={THREE.AdditiveBlending} depthWrite={false}
                    />
                </mesh>
            ))}

            {/* ── Full-screen flash as you enter ───────────────── */}
            <mesh ref={flashRef} position={[0, 0, 0.5]}>
                <planeGeometry args={[40, 40]} />
                <meshBasicMaterial
                    color="#ffffff" transparent opacity={0}
                    blending={THREE.AdditiveBlending} depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* ── Label ────────────────────────────────────────── */}
            {labelVisible && (
                <Html position={[0, -4.8, 0]} center style={{ pointerEvents: 'none' }}>
                    <div style={{
                        fontFamily: 'Courier New, monospace',
                        textAlign: 'center',
                        animation: 'glow 2s ease-in-out infinite',
                    }}>
                        <div style={{
                            fontSize: '8px', letterSpacing: '7px',
                            color: 'rgba(150,170,255,0.5)', textTransform: 'uppercase',
                        }}>
                            keep scrolling · enter the signal
                        </div>
                    </div>
                    <style>{`
            @keyframes glow {
              0%,100%{opacity:0.4;} 50%{opacity:1;}
            }
          `}</style>
                </Html>
            )}
        </group>
    )
}