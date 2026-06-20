// src/experience/Portal.jsx
// ── Glowing entry portal ring at the tunnel mouth ─────────
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import portalFrag from '@/shaders/portal.frag.glsl'

export default function Portal() {
  const meshRef  = useRef()
  const matRef   = useRef()

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime()
    }
    if (meshRef.current) {
      // Slow rotation
      meshRef.current.rotation.z += 0.004
    }
  })

  const uniforms = {
    uTime:  { value: 0 },
    uColor: { value: new THREE.Color('#7b8fff') },
  }

  return (
    <group position={[0, 0, -1]}>
      {/* Main portal disc with custom shader */}
      <mesh ref={meshRef}>
        <planeGeometry args={[14, 14, 1, 1]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={portalFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Physical torus ring */}
      <mesh>
        <torusGeometry args={[5, 0.06, 16, 100]} />
        <meshBasicMaterial
          color="#9090ff"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Outer ambient glow ring */}
      <mesh>
        <torusGeometry args={[5, 0.25, 16, 100]} />
        <meshBasicMaterial
          color="#5060ff"
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  )
}
