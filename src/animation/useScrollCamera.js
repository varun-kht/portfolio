// src/animation/useScrollCamera.js
// ── Drives the camera through the tunnel based on scroll ──
import { useFrame } from '@react-three/fiber'
import { lerp, smootherstep } from '@/utils/math'
import { TUNNEL_LENGTH } from '@/utils/helix'

const CAM_START_Z  =  14   // camera Z before the portal
const CAM_END_Z    = -(TUNNEL_LENGTH + 10)  // camera Z at the finale
const CAM_LEAD     =  15   // how far ahead the camera looks
const MOUSE_DRIFT  =   1.2 // how much the mouse tilts the camera

/**
 * Call inside a component that's a child of <Canvas>.
 * Reads scrollProgress (ref) and mouse (ref) each frame
 * and moves the camera accordingly.
 *
 * @param {React.MutableRefObject} scrollProgress  - 0 to 1
 * @param {React.MutableRefObject} mouse           - { x, y } smooth
 */
export function useScrollCamera(scrollProgress, mouse) {
  useFrame(({ camera }) => {
    const p = scrollProgress.current

    // ── Cinematic easing — slow in, slow out ──────────────
    const eased = smootherstep(0, 1, p)

    // ── Camera position along tunnel Z ────────────────────
    const targetZ = lerp(CAM_START_Z, CAM_END_Z, eased)
    camera.position.z = lerp(camera.position.z, targetZ, 0.06)

    // ── Mouse drift on X / Y ──────────────────────────────
    const targetX = mouse.current.x * MOUSE_DRIFT
    const targetY = mouse.current.y * MOUSE_DRIFT * 0.6
    camera.position.x = lerp(camera.position.x, targetX, 0.04)
    camera.position.y = lerp(camera.position.y, targetY, 0.04)

    // ── Always look slightly ahead down the tunnel ─────────
    camera.lookAt(
      camera.position.x * 0.1,
      camera.position.y * 0.1,
      camera.position.z - CAM_LEAD
    )
  })
}
