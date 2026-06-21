// src/experience/tunnel/TunnelRings.jsx
import { useMemo } from 'react'
import * as THREE from 'three'
import { TUNNEL_START_Z, TUNNEL_LENGTH, TUNNEL_RADIUS } from '@/utils/helix'

export default function TunnelRings() {
    const rings = useMemo(() =>
        Array.from({ length: 80 }, (_, i) => ({
            z: TUNNEL_START_Z + (-(i / 80) * TUNNEL_LENGTH),
            opacity: 0.03 + 0.04 * Math.sin(i * 0.7),
            key: i,
        })),
        [])

    return (
        <group>
            {rings.map(({ z, opacity, key }) => (
                <mesh key={key} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[TUNNEL_RADIUS, 0.015, 8, 64]} />
                    <meshBasicMaterial color="#1a2040" transparent opacity={opacity} depthWrite={false} />
                </mesh>
            ))}
        </group>
    )
}