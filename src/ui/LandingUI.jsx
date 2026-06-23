// src/ui/LandingUI.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function LandingUI({ scrollProgress }) {
  const ref = useRef()
  const progressRef = useRef()
  const hintRef = useRef()

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      Array.from(ref.current.children),
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 1.1, stagger: 0.18, ease: 'power2.out', delay: 0.4 }
    )
  }, [])

  // Use RAF to update DOM directly from ref — avoids React re-renders on every scroll
  useEffect(() => {
    let raf
    const tick = () => {
      const p = scrollProgress?.current ?? 0
      // Progress bar height
      if (progressRef.current) {
        progressRef.current.style.height = `${p * 100}%`
      }
      // Scroll hint fade
      if (hintRef.current) {
        hintRef.current.style.opacity = Math.max(0, 1 - p * 8)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div ref={ref} style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none',
      fontFamily: 'Courier New, monospace',
    }}>
      {/* Top left — name */}
      <div style={{
        position: 'absolute', top: '28px', left: '32px', opacity: 0,
        transition: 'opacity 0.5s',
      }}>
        <div style={{
          fontSize: '10px', letterSpacing: '5px',
          color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', marginBottom: '8px',
        }}>
          portfolio
        </div>
        <div style={{ fontSize: '22px', fontWeight: 300, color: '#fff', letterSpacing: '0.5px' }}>
          Varun
        </div>
        <div style={{
          fontSize: '10px', color: 'rgba(255,255,255,0.3)',
          letterSpacing: '2px', marginTop: '4px',
        }}>
          Creative Developer · Bengaluru
        </div>
      </div>

      {/* Top right — manifesto */}
      <div style={{
        position: 'absolute', top: '28px', right: '32px',
        textAlign: 'right', maxWidth: '200px', opacity: 0,
      }}>
        <div style={{
          fontSize: '9px', letterSpacing: '4px',
          color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase', marginBottom: '10px',
        }}>
          ////// signal
        </div>
        <div style={{
          fontSize: '12px', color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.8, fontWeight: 300,
        }}>
          Building experiences<br />
          that live between<br />
          code and light.
        </div>
      </div>

      {/* Scroll progress bar — right edge */}
      <div style={{
        position: 'absolute', right: '20px', top: '50%',
        transform: 'translateY(-50%)',
        width: '1px', height: '100px',
        background: 'rgba(255,255,255,0.07)', opacity: 0,
      }}>
        <div ref={progressRef} style={{
          position: 'absolute', top: 0, width: '100%',
          background: '#7b8fff',
          boxShadow: '0 0 6px #7b8fff',
          height: '0%',
          transition: 'height 0.1s linear',
        }} />
      </div>

      {/* Bottom scroll hint — fades as you scroll */}
      <div ref={hintRef} style={{
        position: 'absolute', bottom: '40px', left: '50%',
        transform: 'translateX(-50%)', textAlign: 'center',
        opacity: 1,
      }}>
        <div style={{
          width: '1px', height: '36px',
          background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))',
          margin: '0 auto 12px',
          animation: 'linedrop 2s ease-in-out infinite',
        }} />
        <div style={{
          fontSize: '9px', letterSpacing: '5px',
          color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
        }}>
          scroll to discover
        </div>
      </div>

      {/* Bottom left copyright */}
      <div style={{
        position: 'absolute', bottom: '28px', left: '32px', opacity: 0,
        fontSize: '9px', letterSpacing: '2px', color: 'rgba(255,255,255,0.12)',
      }}>
        // {new Date().getFullYear()} · All Rights Reserved
      </div>

      <style>{`
        @keyframes linedrop {
          0%   { transform:scaleY(0); transform-origin:top;    opacity:0; }
          50%  { transform:scaleY(1); transform-origin:top;    opacity:1; }
          100% { transform:scaleY(0); transform-origin:bottom; opacity:0; }
        }
      `}</style>
    </div>
  )
}