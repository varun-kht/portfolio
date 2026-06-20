// src/experience/landing/Constellation.jsx
// Igloo-style constellation lines + numbered nodes
import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

const NODES = [
  { pos: [-4.5, 0.5, -1], label: '01' },
  { pos: [-2.5,-0.5, -3], label: '02' },
  { pos: [ 3.0, 1.0, -2], label: '03' },
  { pos: [ 5.0,-0.2, -1], label: '04' },
  { pos: [ 1.5, 0.8,  1], label: '05' },
]
const EDGES = [[0,1],[1,2],[2,3],[3,4],[4,0],[1,4]]

function ConstellationLine({ start, end }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...start),
      new THREE.Vector3(...end),
    ])
    return g
  }, [start, end])

  return (
    <line geometry={geo}>
      <lineBasicMaterial color="#7b8fff" transparent opacity={0.18} />
    </line>
  )
}

function ConstellationNode({ pos }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + 0.2 * Math.sin(clock.getElapsedTime() * 1.5 + pos[0]))
    }
  })
  return (
    <mesh ref={ref} position={pos}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color="#7b8fff" />
    </mesh>
  )
}

export default function Constellation() {
  return (
    <group>
      {EDGES.map(([a, b], i) => (
        <ConstellationLine key={i} start={NODES[a].pos} end={NODES[b].pos} />
      ))}
      {NODES.map((n, i) => (
        <ConstellationNode key={i} pos={n.pos} />
      ))}
    </group>
  )
}
