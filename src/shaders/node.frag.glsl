// src/shaders/node.frag.glsl
// ── Fragment shader for content node halos ───────────────

uniform float uTime;
uniform vec3  uColor;
uniform float uProximity;  // 0–1, how close the camera is

varying vec2 vUv;

void main() {
  // ── Radial glow from center ───────────────────────────
  float dist  = distance(vUv, vec2(0.5));
  float glow  = 1.0 - smoothstep(0.0, 0.5, dist);
  glow        = pow(glow, 2.5);

  // ── Pulse ring ────────────────────────────────────────
  float ring     = abs(dist - 0.35 - sin(uTime * 1.5) * 0.05);
  float ringGlow = smoothstep(0.04, 0.0, ring) * 0.6;

  // ── Proximity amplifies brightness ────────────────────
  float amp = 0.3 + uProximity * 0.7;

  float alpha = (glow + ringGlow) * amp;

  gl_FragColor = vec4(uColor, alpha);
}
