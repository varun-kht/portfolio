// src/shaders/ray.vert.glsl
// ── Vertex shader for the helix light rays ───────────────

uniform float uTime;
uniform float uProgress;  // scroll progress 0–1

varying float vProgress;  // pass along-curve progress to fragment
varying vec3  vPosition;

void main() {
  vProgress = position.z / -150.0;  // normalize Z to 0–1
  vPosition = position;

  // Subtle vertex wobble — makes rays feel alive
  vec3 pos = position;
  float wobble = sin(uTime * 2.0 + vProgress * 12.0) * 0.04;
  pos.x += wobble;
  pos.y += wobble * 0.6;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
