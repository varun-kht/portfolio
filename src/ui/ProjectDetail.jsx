// src/ui/ProjectDetail.jsx  — Igloo-style dark overlay
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ProjectDetail({ project, onClose }) {
  const overlayRef = useRef()
  const panelRef   = useRef()

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity:0 }, { opacity:1, duration:0.4 })
    gsap.fromTo(panelRef.current,
      { opacity:0, y:30, scale:0.97 },
      { opacity:1, y:0, scale:1, duration:0.55, ease:'power2.out', delay:0.1 }
    )
  }, [])

  const close = () => {
    gsap.to(overlayRef.current, { opacity:0, duration:0.35, onComplete: onClose })
  }

  return (
    <div
      ref={overlayRef}
      onClick={close}
      style={{
        position:'fixed', inset:0, background:'rgba(2,5,8,0.92)',
        display:'flex', alignItems:'center', justifyContent:'center',
        zIndex:500, backdropFilter:'blur(8px)',
      }}
    >
      <div
        ref={panelRef}
        onClick={e => e.stopPropagation()}
        style={{
          background:'rgba(6,10,20,0.95)',
          border:`1px solid ${project.color}22`,
          borderRadius:'4px',
          padding:'48px',
          maxWidth:'560px',
          width:'90vw',
          fontFamily:'Courier New, monospace',
          position:'relative',
        }}
      >
        {/* Close */}
        <button
          onClick={close}
          style={{
            position:'absolute', top:'20px', right:'24px',
            background:'none', border:'none', color:'rgba(255,255,255,0.25)',
            fontFamily:'Courier New, monospace', fontSize:'10px',
            letterSpacing:'3px', cursor:'pointer', textTransform:'uppercase',
          }}
        >
          [ close ]
        </button>

        {/* Tag */}
        <div style={{
          fontSize:'9px', letterSpacing:'5px', color: project.color,
          textTransform:'uppercase', marginBottom:'16px',
        }}>
          ////// {project.year}
        </div>

        {/* Title */}
        <h2 style={{
          fontSize:'clamp(22px,4vw,34px)', fontWeight:300,
          color:'#fff', marginBottom:'10px', lineHeight:1.1,
        }}>
          {project.title}
        </h2>

        {/* Role */}
        <div style={{
          fontSize:'11px', letterSpacing:'2px', color:'rgba(255,255,255,0.35)',
          textTransform:'uppercase', marginBottom:'28px',
        }}>
          {project.role}
        </div>

        {/* Divider */}
        <div style={{
          width:'40px', height:'1px',
          background: project.color, opacity:0.4, marginBottom:'28px',
        }} />

        {/* Summary */}
        <div style={{
          fontSize:'9px', letterSpacing:'4px', color:'rgba(255,255,255,0.2)',
          textTransform:'uppercase', marginBottom:'14px',
        }}>
          ////// Summary
        </div>
        <p style={{
          fontSize:'13px', color:'rgba(255,255,255,0.65)',
          lineHeight:1.85, fontWeight:300, marginBottom:'32px',
        }}>
          {project.desc}
        </p>

        {/* Links */}
        {project.url && project.url !== '#' && (
          <>
            <div style={{
              fontSize:'9px', letterSpacing:'4px', color:'rgba(255,255,255,0.2)',
              textTransform:'uppercase', marginBottom:'12px',
            }}>
              /// Visit
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: project.color, textDecoration:'none',
                fontSize:'11px', letterSpacing:'2px',
              }}
            >
              [website] ↑
            </a>
          </>
        )}
      </div>
    </div>
  )
}
