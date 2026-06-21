// src/experience/portal/PortalRings.jsx
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RINGS = [
    { z: -26, radius: 5.2, segs: 12, tube: 0.13, color: '#7888cc', speed: 1 },
    { z: -29, radius: 4.6, segs: 10, tube: 0.10, color: '#99aaee', speed: -1 },
    { z: -32, radius: 3.9, segs: 8, tube: 0.08, color: '#bbccff', speed: 1 },
]
const GAP = 0.18

function arcCurve(startAngle, arcLen, r) {
    const pts = []
    for (let i = 0; i <= 16; i++) {
        const a = startAngle + (i / 16) * arcLen
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0))
    }
    return new THREE.CatmullRomCurve3(pts)
}

function Ring({ cfg }) {
    const groupRef = useRef()
    const flashRef = useRef()
    const passed = useRef(false)
    const flash = useRef(0)

    const segArc = (Math.PI * 2) / cfg.segs - GAP

    const geos = useMemo(() =>
        Array.from({ length: cfg.segs }, (_, i) => {
            const start = (i / cfg.segs) * Math.PI * 2 + GAP / 2
            return new THREE.TubeGeometry(arcCurve(start, segArc, cfg.radius), 16, cfg.tube, 8, false)
        }),
        [cfg])

    useFrame(({ camera, clock }) => {
        const t = clock.getElapsedTime()
        if (!groupRef.current) return

        // Camera passes through → flash
        if (!passed.current && camera.position.z < cfg.z) {
            passed.current = true
            flash.current = 1
        }
        if (flash.current > 0) flash.current = Math.max(0, flash.current - 0.022)

        groupRef.current.rotation.z = t * 0.06 * cfg.speed

        if (flashRef.current) {
            flashRef.current.material.opacity = flash.current * 0.65
        }
    })

    return (
        <group ref={groupRef} position={[0, 0, cfg.z]}>
            {geos.map((geo, i) => (
                <mesh key={i} geometry={geo}>
                    <meshStandardMaterial
                        color={cfg.color} emissive={cfg.color} emissiveIntensity={0.4}
                        metalness={0.9} roughness={0.1} transparent opacity={0.95}
                    />
                </mesh>
            ))}

            {/* Glow disc inside ring */}
            <mesh>
                <circleGeometry args={[cfg.radius * 0.93, 64]} />
                <meshBasicMaterial color={cfg.color} transparent opacity={0.05}
                    side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>

            {/* Soft torus glow */}
            {[0.22, 0.12].map((tr, i) => (
                <mesh key={i}>
                    <torusGeometry args={[cfg.radius, tr, 8, 100]} />
                    <meshBasicMaterial color={cfg.color} transparent opacity={i === 0 ? 0.2 : 0.1}
                        blending={THREE.AdditiveBlending} depthWrite={false} />
                </mesh>
            ))}

            {/* Flash plane when camera passes through */}
            <mesh ref={flashRef} position={[0, 0, 0.2]}>
                <planeGeometry args={[40, 40]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0}
                    blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
        </group>
    )
}

export default function PortalRings() {
    return <>{RINGS.map((r, i) => <Ring key={i} cfg={r} />)}</>
}