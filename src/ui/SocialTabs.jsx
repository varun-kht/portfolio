// src/ui/SocialTabs.jsx
import { useEffect, useRef } from 'react'

export default function SocialTabs({ socials, active, onChange, scrollProgress }) {
  const containerRef = useRef()
  const current = socials.find(s => s.id === active)

  // Fade in only when near the platform
  useEffect(() => {
    if (!containerRef.current) return
    let raf
    const tick = () => {
      const p = scrollProgress?.current ?? 0
      // Fade in when scroll > 0.88 (platform zone)
      const opacity = Math.max(0, (p - 0.88) / 0.08)
      containerRef.current.style.opacity = opacity
      containerRef.current.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none'
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div ref={containerRef} style={{
      position: 'fixed', top: '32px', left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex', gap: '8px',
      zIndex: 20, fontFamily: 'Courier New, monospace',
      opacity: 0, pointerEvents: 'none',
    }}>
      {socials.map(s => {
        const isActive = s.id === active
        return (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            style={{
              background: isActive ? `${s.color}18` : 'transparent',
              border: isActive ? `1px solid ${s.color}66` : '1px solid rgba(255,255,255,0.08)',
              color: isActive ? s.color : 'rgba(255,255,255,0.3)',
              fontFamily: 'Courier New, monospace',
              fontSize: '9px', letterSpacing: '3px',
              textTransform: 'uppercase',
              padding: '8px 18px', cursor: 'pointer',
              borderRadius: '2px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              if (!isActive) e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.3)'
            }}
          >
            {s.label}
          </button>
        )
      })}

      {/* Bottom label */}
      <div style={{
        position: 'fixed', bottom: '36px', left: '50%',
        transform: 'translateX(-50%)', textAlign: 'center',
        fontFamily: 'Courier New, monospace',
        fontSize: '9px', letterSpacing: '5px',
        color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase',
        pointerEvents: 'none',
      }}>
        end of signal
      </div>
    </div>
  )
}
