// src/shaders/particle.frag.glsl
// ── Soft circular particle ────────────────────────────────

uniform vec3  uColor;
uniform float uOpacity;

void main() {
  // gl_PointCoord gives UV within the point sprite (0–1)
  float dist  = distance(gl_PointCoord, vec2(0.5));
  float alpha = smoothstep(0.5, 0.1, dist) * uOpacity;

  gl_FragColor = vec4(uColor, alpha);
}
