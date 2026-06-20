// src/shaders/portal.frag.glsl
// ── Portal entry ring shimmer ─────────────────────────────

uniform float uTime;
uniform vec3  uColor;

varying vec2 vUv;

void main() {
  float dist = distance(vUv, vec2(0.5));

  // ── Ring shape ────────────────────────────────────────
  float innerR = 0.44;
  float outerR = 0.50;
  float ring   = smoothstep(innerR - 0.01, innerR, dist)
               * smoothstep(outerR + 0.01, outerR, dist);

  // ── Rotating shimmer ──────────────────────────────────
  float angle   = atan(vUv.y - 0.5, vUv.x - 0.5);
  float shimmer = 0.5 + 0.5 * sin(angle * 6.0 - uTime * 3.0);

  // ── Outer ambient glow ────────────────────────────────
  float glow = smoothstep(0.5, 0.2, dist) * 0.15;

  float alpha = ring * (0.6 + shimmer * 0.4) + glow;

  gl_FragColor = vec4(uColor, alpha);
}
