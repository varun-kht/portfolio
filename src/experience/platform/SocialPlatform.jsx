// src/experience/platform/SocialPlatform.jsx
import { useState }       from 'react'
import { Canvas }         from '@react-three/fiber'
import { AdaptiveDpr }    from '@react-three/drei'
import PlatformBase       from './PlatformBase'
import ParticleSocial     from './ParticleSocial'
import Stars              from '../environment/Stars'
import SocialTabs         from '@/ui/SocialTabs'
import CustomCursor       from '@/ui/CustomCursor'
import { SOCIALS }        from '@/data/socials'

export default function SocialPlatform() {
  const [active, setActive] = useState('x')
  const current = SOCIALS.find(s => s.id === active) || SOCIALS[0]

  return (
    <>
      <Canvas
        camera={{ fov:60, near:0.01, far:200, position:[0, 1.5, 9] }}
        dpr={[1,2]}
        gl={{ antialias:true, alpha:false }}
        style={{ position:'fixed', inset:0 }}
      >
        <AdaptiveDpr pixelated />
        <color attach="background" args={['#020508']} />
        <fog attach="fog" args={['#020508', 18, 60]} />
        <Stars />
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 6, 0]} intensity={4} color={current.color} distance={25} />
        <PlatformBase />
        <ParticleSocial activeSocial={active} />
      </Canvas>

      {/* Tab switcher + labels */}
      <SocialTabs
        socials={SOCIALS}
        active={active}
        onChange={setActive}
      />

      {/* Bottom label */}
      <div style={{
        position:'fixed', bottom:'36px', left:'50%',
        transform:'translateX(-50%)', textAlign:'center',
        fontFamily:'Courier New, monospace', pointerEvents:'none',
      }}>
        <div style={{ fontSize:'9px', letterSpacing:'5px', color:'rgba(255,255,255,0.2)',
          textTransform:'uppercase', marginBottom:'8px' }}>
          end of signal
        </div>
        <a
          href={current.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize:'12px', letterSpacing:'3px', color: current.color,
            textDecoration:'none', textTransform:'uppercase',
            borderBottom:`1px solid ${current.color}44`, paddingBottom:'2px',
            pointerEvents:'all',
          }}
        >
          {current.label} ↗
        </a>
      </div>
    </>
  )
}
