// src/experience/landing/ProjectCubesZ.jsx
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { PROJECTS } from '@/data/projects'
import { lerp } from '@/utils/math'

const easeOutBack = x => {
    const c1 = 1.4, c3 = c1 + 1
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

const POSITIONS = [
    [-2.0, 0, -5],
    [2.0, 0, -9],
    [-2.0, 0, -13],
    [2.0, 0, -17],
    [0.0, 0, -21],
]

function Cube({ project, pos, index, onClick }) {
    const ref = useRef()
    const appeared = useRef(false)
    const animP = useRef(0)
    const [hovered, setHovered] = useState(false)

    useFrame(({ camera, clock }) => {
        const t = clock.getElapsedTime()
        if (!appeared.current && camera.position.z <= pos[2] + 5) appeared.current = true
        if (appeared.current && animP.current < 1) animP.current = Math.min(1, animP.current + 0.018)
        if (!ref.current) return
        const e = Math.max(0, easeOutBack(animP.current))
        const fy = animP.current >= 1 ? Math.sin(t * 0.55 + index * 1.3) * 0.15 : 0
        ref.current.position.set(pos[0], lerp(pos[1] + 7, pos[1], e) + fy, pos[2])
        ref.current.scale.setScalar(Math.max(0.001, e))
        if (animP.current >= 1) {
            ref.current.rotation.x += 0.003
            ref.current.rotation.y += 0.005
        }
    })

    return (
        <group ref={ref} position={pos}>
            <mesh
                onClick={() => animP.current > 0.8 && onClick(project)}
                onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
                onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'none' }}
            >
                <boxGeometry args={[0.9, 0.9, 0.9]} />
                <meshStandardMaterial
                    color={hovered ? '#fff' : '#0e1230'} emissive={project.color}
                    emissiveIntensity={hovered ? 0.8 : 0.25} transparent opacity={0.92}
                    roughness={0.08} metalness={0.9}
                />
            </mesh>
            <mesh>
                <boxGeometry args={[0.91, 0.91, 0.91]} />
                <meshBasicMaterial color={project.color} wireframe transparent opacity={hovered ? 0.6 : 0.25} />
            </mesh>
            <Html
                position={[index % 2 === 0 ? 1.3 : -1.3, 0.5, 0]}
                distanceFactor={7}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
                <div style={{ fontFamily: 'Courier New,monospace', textAlign: index % 2 === 0 ? 'left' : 'right', whiteSpace: 'nowrap' }}>
                    <div style={{ fontSize: '8px', letterSpacing: '3px', color: project.color, textTransform: 'uppercase', marginBottom: '3px' }}>
                        SIGNAL_{String(index + 1).padStart(2, '0')}
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#fff', marginBottom: '2px' }}>
                        {project.title}
                    </div>
                    <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                        {project.role}
                    </div>
                    {hovered && <div style={{ fontSize: '8px', color: project.color, marginTop: '4px' }}>[ explore ]</div>}
                </div>
            </Html>
        </group>
    )
}

export default function ProjectCubesZ({ onProjectClick }) {
    return (
        <group>
            {PROJECTS.map((p, i) => (
                <Cube key={p.id} project={p} pos={POSITIONS[i % POSITIONS.length]} index={i} onClick={onProjectClick} />
            ))}
        </group>
    )
}