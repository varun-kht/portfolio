// src/experience/nodes/NodeGlow.jsx
// ── The halo glow plane around each content node ──────────
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import nodeFrag from '@/shaders/node.frag.glsl'

export default function NodeGlow({ color = '#7b8fff', proximity = 0 }) {
  const matRef = useRef()

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value      = clock.getElapsedTime()
      matRef.current.uniforms.uProximity.value = proximity
    }
  })

  return (
    <mesh>
      <planeGeometry args={[6, 6]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={nodeFrag}
        uniforms={{
          uTime:      { value: 0 },
          uColor:     { value: new THREE.Color(color) },
          uProximity: { value: 0 },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
