// src/experience/platform/PlatformZone.jsx
import ParticleSocial from './ParticleSocial'
import PlatformBase from './PlatformBase'

const PLATFORM_Z = -168

export default function PlatformZone({ activeSocial }) {
    return (
        <group position={[0, 0, PLATFORM_Z]}>
            <PlatformBase />
            <group position={[0, 1.5, 0]}>
                <ParticleSocial activeSocial={activeSocial} />
            </group>
        </group>
    )
}