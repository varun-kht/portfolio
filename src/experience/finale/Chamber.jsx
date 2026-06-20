// src/experience/finale/Chamber.jsx
// ── The large dark room the tunnel opens into ─────────────
import * as THREE from 'three'

export default function Chamber() {
  return (
    <group>
      {/* Floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -8, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial color="#010306" transparent opacity={0.95} />
      </mesh>

      {/* Faint ambient ring on the floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -7.9, 0]}>
        <ringGeometry args={[4, 4.05, 128]} />
        <meshBasicMaterial color="#1a1f40" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -7.9, 0]}>
        <ringGeometry args={[7, 7.02, 128]} />
        <meshBasicMaterial color="#1a1f40" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
