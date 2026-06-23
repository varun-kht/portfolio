// src/experience/UnifiedCamera.jsx
// ── Cinematic camera — heavy, physical, alive ─────────────────────────────────
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '@/utils/math'
import { TUNNEL_LENGTH } from '@/utils/helix'

const TUNNEL_MOUTH_Y = -71
const TUNNEL_END_Y   = TUNNEL_MOUTH_Y - TUNNEL_LENGTH   // -189
const PLATFORM_Y     = TUNNEL_END_Y - 12                // -201

export { PLATFORM_Y, TUNNEL_MOUTH_Y }

// Opening: far back, high, off-axis — monumental approach
const OPENING_POS    = new THREE.Vector3(8, 22, 55)
const OPENING_LOOKAT = new THREE.Vector3(-1.5, -3, 0)

export default function UnifiedCamera({ scrollProgress, mouse }) {
  const currentPos    = useRef(OPENING_POS.clone())
  const currentLookAt = useRef(OPENING_LOOKAT.clone())
  const currentFov    = useRef(22)
  const dampedPos     = useRef(OPENING_POS.clone())
  const dampedLookAt  = useRef(OPENING_LOOKAT.clone())

  // ── Spline layout ─────────────────────────────────────────────────────────
  // APPROACH  p=0.00→0.33  (4 waypoints) — Z fly-in, 22° FOV
  // LANDING   p=0.33→0.42  (1 waypoint)  — settle at figure
  // CUBES     p=0.42→0.67  (3 waypoints) — vertical drop, each cube gets ~5% scroll
  // PORTAL    p=0.67→0.75  (1 waypoint)  — approach portal
  // TUNNEL    p=0.75→0.92  (2 waypoints) — dive
  // PLATFORM  p=0.92→1.00  (1 waypoint)  — finale
  //
  // 13 total points → each point at p = i/12
  const { posSpline, lookSpline } = useMemo(() => {
    const pos = [
      new THREE.Vector3( 8,   22,   55),   // p=0/12  opening — far, high, off-axis
      new THREE.Vector3( 6,   16,   40),   // p=1/12  approaching
      new THREE.Vector3( 4,    9,   26),   // p=2/12  still distant
      new THREE.Vector3( 2,    4,   16),   // p=3/12  nearly arrived
      new THREE.Vector3( 0,    1.5, 10),   // p=4/12  at the figure — horizontal done
      new THREE.Vector3( 0,   -9,   10),   // p=5/12  first cube level
      new THREE.Vector3( 0,  -24,   10),   // p=6/12  mid cubes
      new THREE.Vector3( 0,  -39,    8),   // p=7/12  last cube level
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y + 14, 0.01), // p=8/12  approaching portal
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y,       0.01), // p=9/12  entering tunnel
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y - 60,  0.01), // p=10/12 deep tunnel
      new THREE.Vector3( 0,  TUNNEL_END_Y + 10,    2),    // p=11/12 near end
      new THREE.Vector3( 0,  PLATFORM_Y + 2.5,    14),    // p=12/12 finale
    ]
    const look = [
      new THREE.Vector3(-1.5, -3,    0),   // p=0/12  aimed at figure from afar
      new THREE.Vector3(-1.2, -3,    0),   // p=1/12
      new THREE.Vector3(-0.8, -2.5,  0),   // p=2/12
      new THREE.Vector3(-0.4, -1.5,  0),   // p=3/12
      new THREE.Vector3( 0,    0,   -2),   // p=4/12  arrived
      new THREE.Vector3( 0,   -9,    0),   // p=5/12  first cube
      new THREE.Vector3( 0,  -24,    0),   // p=6/12  mid cubes
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y, 0),          // p=7/12
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y - 20, 0),     // p=8/12
      new THREE.Vector3( 0,  TUNNEL_MOUTH_Y - 50, 0),     // p=9/12
      new THREE.Vector3( 0,  TUNNEL_END_Y  - 10,  0),     // p=10/12
      new THREE.Vector3( 0,  PLATFORM_Y   -  5,   0),     // p=11/12
      new THREE.Vector3( 0,  PLATFORM_Y   +  1.5, 0),     // p=12/12 finale
    ]
    return {
      posSpline:  new THREE.CatmullRomCurve3(pos),
      lookSpline: new THREE.CatmullRomCurve3(look),
    }
  }, [])

  useFrame(({ camera, clock }) => {
    const p = scrollProgress.current
    const t = clock.getElapsedTime()

    const splinePos  = posSpline.getPoint(p)
    const splineLook = lookSpline.getPoint(p)

    // Mouse parallax — max during approach/landing, minimal in tunnel
    const mx = (mouse?.current?.x || 0)
    const my = (mouse?.current?.y || 0)
    const par = p < 0.33 ? 0.6 : p < 0.42 ? lerp(0.6, 1.0, (p - 0.33) / 0.09) : p < 0.50 ? lerp(1.0, 0.3, (p - 0.42) / 0.08) : 0.2
    splinePos.x += mx * par
    splinePos.y += my * par * 0.35

    // Procedural micro-drift
    splinePos.x += Math.sin(t * 0.13) * 0.06 + Math.sin(t * 0.07) * 0.04
    splinePos.y += Math.cos(t * 0.11) * 0.04 + Math.cos(t * 0.09) * 0.03
    splinePos.z += Math.sin(t * 0.09) * 0.03
    splineLook.x += Math.sin(t * 0.08) * 0.08
    splineLook.y += Math.cos(t * 0.10) * 0.05

    // Double-damped interpolation — crane weight
    dampedPos.current.lerp(splinePos, 0.035)
    dampedLookAt.current.lerp(splineLook, 0.035)
    currentPos.current.lerp(dampedPos.current, 0.055)
    currentLookAt.current.lerp(dampedLookAt.current, 0.055)

    camera.position.copy(currentPos.current)
    camera.lookAt(currentLookAt.current)

    // FOV animation
    // Approach (p<0.42): 22° — tight, monumental
    // Cubes    (p 0.42→0.58): 22→26°
    // Tunnel   (p 0.58→0.85): 26→30°
    // Finale   (p 0.85→1.00): 30→35°
    const targetFov =
      p < 0.42 ? 22
      : p < 0.58 ? lerp(22, 26, (p - 0.42) / 0.16)
      : p < 0.85 ? lerp(26, 30, (p - 0.58) / 0.27)
      : lerp(30, 35, (p - 0.85) / 0.15)

    currentFov.current = lerp(currentFov.current, targetFov, 0.008)
    camera.fov = currentFov.current
    camera.updateProjectionMatrix()
  })

  return null
}
