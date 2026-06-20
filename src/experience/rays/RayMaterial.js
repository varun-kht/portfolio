// src/experience/rays/RayMaterial.js
// ── Custom ShaderMaterial for the helix rays ──────────────
import * as THREE from 'three'
import rayVert from '@/shaders/ray.vert.glsl'
import rayFrag from '@/shaders/ray.frag.glsl'

/**
 * Factory — creates a new ShaderMaterial for a ray.
 * @param {string} colorHex - e.g. '#7b8fff'
 * @param {number} opacity  - base opacity
 */
export function createRayMaterial(colorHex = '#7b8fff', opacity = 0.9) {
  return new THREE.ShaderMaterial({
    vertexShader:   rayVert,
    fragmentShader: rayFrag,
    uniforms: {
      uTime:     { value: 0 },
      uColor:    { value: new THREE.Color(colorHex) },
      uOpacity:  { value: opacity },
      uProgress: { value: 0 },
    },
    transparent: true,
    depthWrite:  false,
    blending:    THREE.AdditiveBlending,
  })
}
