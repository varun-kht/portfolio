// src/animation/useUnifiedCamera.js
import { useFrame } from '@react-three/fiber'
import { lerp } from '@/utils/math'

export const CAM_START_Z = 15
export const CAM_END_Z = -180

export const ZONE_PORTAL = 0.22   // portal rings begin
export const ZONE_TUNNEL = 0.32   // fully inside tunnel
export const ZONE_PLATFORM = 0.88   // arrived at platform

export function useUnifiedCamera(scrollProgress, mouse) {
    useFrame(({ camera, scene }) => {
        const p = scrollProgress.current

        // ── Z travel: linear scroll → world depth ─────────────
        const targetZ = lerp(CAM_START_Z, CAM_END_Z, p)
        camera.position.z = lerp(camera.position.z, targetZ, 0.07)

        // ── Mouse drift only inside tunnel ─────────────────────
        const inTunnel = p > ZONE_TUNNEL && p < ZONE_PLATFORM
        const mx = mouse?.current?.x || 0
        const my = mouse?.current?.y || 0
        camera.position.x = lerp(camera.position.x, mx * (inTunnel ? 1.2 : 0.05), 0.05)
        camera.position.y = lerp(camera.position.y, my * (inTunnel ? 0.7 : 0.05), 0.05)

        // ── Always look ahead ─────────────────────────────────
        camera.lookAt(
            camera.position.x * 0.12,
            camera.position.y * 0.12,
            camera.position.z - 12
        )

        // ── Adaptive fog ───────────────────────────────────────
        if (scene.fog) {
            scene.fog.density = lerp(
                scene.fog.density,
                p > ZONE_TUNNEL ? 0.016 : 0.007,
                0.04
            )
        }
    })
}