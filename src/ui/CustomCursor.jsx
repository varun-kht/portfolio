// src/ui/CustomCursor.jsx
import { useEffect, useRef } from 'react'
import { lerp } from '@/utils/math'

export default function CustomCursor() {
  const dotRef  = useRef()
  const ringRef = useRef()
  const pos     = useRef({ x: -100, y: -100 })
  const ring    = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const move = e => { pos.current.x = e.clientX; pos.current.y = e.clientY }
    window.addEventListener('mousemove', move)
    let raf
    const tick = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.1)
      if (dotRef.current) {
        dotRef.current.style.transform  = `translate(${pos.current.x}px,${pos.current.y}px) translate(-50%,-50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px) translate(-50%,-50%)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  const base = {
    position:'fixed', top:0, left:0,
    pointerEvents:'none', zIndex:9000,
  }

  return (
    <>
      <div ref={dotRef} style={{
        ...base,
        width:'5px', height:'5px',
        background:'#fff', borderRadius:'50%',
        mixBlendMode:'screen',
      }} />
      <div ref={ringRef} style={{
        ...base,
        width:'28px', height:'28px',
        border:'1px solid rgba(255,255,255,0.22)',
        borderRadius:'50%',
        transition:'width 0.2s, height 0.2s',
      }} />
    </>
  )
}
