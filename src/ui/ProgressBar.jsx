// src/ui/ProgressBar.jsx
import { useEffect, useRef } from 'react'
export default function ProgressBar({ scrollProgress }) {
  const fillRef = useRef()
  useEffect(() => {
    let raf
    const tick = () => {
      if (fillRef.current) fillRef.current.style.height = (scrollProgress.current * 100) + '%'
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])
  return (
    <div style={{
      position:'fixed', left:'28px', top:'50%', transform:'translateY(-50%)',
      width:'1px', height:'120px', background:'rgba(255,255,255,0.07)',
    }}>
      <div ref={fillRef} style={{
        position:'absolute', bottom:0, width:'100%', background:'#7b8fff',
        boxShadow:'0 0 6px #7b8fff', transition:'height 0.1s linear',
      }} />
    </div>
  )
}
