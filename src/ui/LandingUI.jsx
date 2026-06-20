// src/ui/LandingUI.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import '@/styles/typography.css'

export default function LandingUI({ onEnter }) {
  const ref = useRef()
  useEffect(() => {
    gsap.fromTo(ref.current.children,
      { opacity:0, y:20 },
      { opacity:1, y:0, duration:1, stagger:0.18, ease:'power2.out', delay:0.4 }
    )
  }, [])

  return (
    <div ref={ref} style={{
      position:'fixed', inset:0, pointerEvents:'none',
      fontFamily:'Courier New, monospace',
    }}>
      {/* Top left — name */}
      <div style={{
        position:'absolute', top:'28px', left:'32px', opacity:0,
      }}>
        <div style={{ fontSize:'11px', letterSpacing:'5px', color:'rgba(255,255,255,0.25)',
          textTransform:'uppercase', marginBottom:'6px' }}>
          portfolio
        </div>
        <div style={{ fontSize:'20px', fontWeight:300, color:'#fff', letterSpacing:'1px' }}>
          Varun
        </div>
        <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.3)', letterSpacing:'2px', marginTop:'3px' }}>
          Creative Developer
        </div>
      </div>

      {/* Top right — manifesto */}
      <div style={{
        position:'absolute', top:'28px', right:'32px', textAlign:'right',
        maxWidth:'220px', opacity:0,
      }}>
        <div style={{ fontSize:'9px', letterSpacing:'4px', color:'rgba(255,255,255,0.2)',
          textTransform:'uppercase', marginBottom:'8px' }}>
          ////// signal
        </div>
        <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.45)', lineHeight:1.7, fontWeight:300 }}>
          Building experiences<br/>
          that live between<br/>
          code and light.
        </div>
      </div>

      {/* Center bottom — enter button */}
      <div style={{
        position:'absolute', bottom:'44px', left:'50%',
        transform:'translateX(-50%)', textAlign:'center', opacity:0,
        pointerEvents:'all',
      }}>
        <button
          onClick={onEnter}
          style={{
            background:'transparent',
            border:'1px solid rgba(255,255,255,0.15)',
            color:'rgba(255,255,255,0.6)',
            fontFamily:'Courier New, monospace',
            fontSize:'10px',
            letterSpacing:'5px',
            textTransform:'uppercase',
            padding:'14px 32px',
            cursor:'pointer',
            transition:'all 0.3s ease',
            borderRadius:'2px',
          }}
          onMouseEnter={e => {
            e.target.style.borderColor = '#7b8fff'
            e.target.style.color       = '#fff'
            e.target.style.boxShadow   = '0 0 20px rgba(123,143,255,0.2)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'rgba(255,255,255,0.15)'
            e.target.style.color       = 'rgba(255,255,255,0.6)'
            e.target.style.boxShadow   = 'none'
          }}
        >
          enter the signal ↗
        </button>
        <div style={{
          marginTop:'12px', fontSize:'9px', letterSpacing:'3px',
          color:'rgba(255,255,255,0.15)', textTransform:'uppercase',
        }}>
          click cubes to explore projects
        </div>
      </div>

      {/* Bottom left — copyright */}
      <div style={{
        position:'absolute', bottom:'28px', left:'32px',
        fontSize:'9px', letterSpacing:'2px', color:'rgba(255,255,255,0.15)',
        opacity:0,
      }}>
        // {new Date().getFullYear()} · All Rights Reserved
      </div>
    </div>
  )
}
