// src/ui/EnterHint.jsx
import { useState, useEffect } from 'react'
export default function EnterHint({ scrollProgress }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    let raf
    const check = () => { setVisible(scrollProgress.current < 0.03); raf = requestAnimationFrame(check) }
    raf = requestAnimationFrame(check)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])
  return (
    <div style={{
      position:'fixed', bottom:'36px', left:'50%', transform:'translateX(-50%)',
      fontFamily:'Courier New, monospace', fontSize:'10px', letterSpacing:'5px',
      textTransform:'uppercase', color:'rgba(255,255,255,0.25)',
      opacity: visible ? 1 : 0, transition:'opacity 1s ease',
      animation:'pulse 3s ease-in-out infinite',
      pointerEvents:'none',
    }}>
      scroll to travel
      <style>{`@keyframes pulse{0%,100%{opacity:0.25}50%{opacity:0.6}}`}</style>
    </div>
  )
}
