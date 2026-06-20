// src/shaders/ray.frag.glsl
// ── Fragment shader for the helix light rays ─────────────

uniform float uTime;
uniform vec3  uColor;
uniform float uOpacity;
uniform float uProgress;  // scroll progress — used to animate ray flow

varying float vProgress;
varying vec3  vPosition;

void main() {
  // ── Flowing energy pulse along the ray ────────────────
  float flow      = mod(vProgress - uTime * 0.3, 1.0);
  float pulse     = smoothstep(0.0, 0.15, flow) * smoothstep(0.5, 0.15, flow);

  // ── Fade at the ends so ray doesn't hard-clip ─────────
  float fadeStart = smoothstep(0.0, 0.08, vProgress);
  float fadeEnd   = smoothstep(1.0, 0.92, vProgress);
  float fade      = fadeStart * fadeEnd;

  // ── Core brightness ───────────────────────────────────
  float brightness = 0.5 + pulse * 0.5;

  // ── Subtle flicker ────────────────────────────────────
  float flicker = 1.0 + sin(uTime * 8.0 + vProgress * 20.0) * 0.04;

  float alpha = uOpacity * fade * brightness * flicker;

  gl_FragColor = vec4(uColor * brightness, alpha);
}
