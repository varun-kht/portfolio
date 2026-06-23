// src/experience/PostProcessing.jsx
// ── Cinema-grade post-processing stack ────────────────────────────────────────
// Uses @react-three/postprocessing (already installed)
//
// Stack (order matters — bottom to top):
//   1. SMAA anti-aliasing
//   2. Bloom — organic light bleed from emissive surfaces
//   3. Depth of Field — very subtle, macro-photography feel
//   4. Vignette — draws eye to center, cinematic framing
//   5. Noise — film grain, destroys the "digital clean" look
//
import { EffectComposer, Bloom, Vignette, Noise, SMAA, DepthOfField } from '@react-three/postprocessing'
import { BlendFunction, KernelSize } from 'postprocessing'

export default function PostProcessing() {
  return (
    <EffectComposer
      disableNormalPass
      multisampling={0}  // we use SMAA instead of MSAA
    >
      {/* ── Anti-aliasing ─────────────────────────────────────────── */}
      <SMAA />

      {/* ── Bloom — low threshold so emissives bleed softly ──────── */}
      <Bloom
        intensity={0.55}
        luminanceThreshold={0.18}
        luminanceSmoothing={0.9}
        kernelSize={KernelSize.LARGE}
        mipmapBlur
      />

      {/* ── Depth of Field — very subtle, reinforces scale ────────── */}
      {/* focusDistance/focalLength in normalized units (0-1) */}
      <DepthOfField
        focusDistance={0.0}
        focalLength={0.02}
        bokehScale={1.2}
        height={480}
      />

      {/* ── Vignette — subtle darkening at frame edges ───────────── */}
      <Vignette
        offset={0.25}
        darkness={0.55}
        eskil={false}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* ── Film Grain — destroys the "clean digital" look ───────── */}
      <Noise
        premultiply
        blendFunction={BlendFunction.ADD}
        opacity={0.028}
      />
    </EffectComposer>
  )
}
