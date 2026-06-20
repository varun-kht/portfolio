// src/hooks/useScroll.js
import { useEffect, useRef } from 'react'
import { lerp, clamp } from '@/utils/math'

export function useScroll(speed = 0.0005) {
  const progress    = useRef(0)
  const rawProgress = useRef(0)

  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault()
      rawProgress.current = clamp(rawProgress.current + e.deltaY * speed, 0, 1)
    }
    let lastY = 0
    const onTouchStart = (e) => { lastY = e.touches[0].clientY }
    const onTouchMove  = (e) => {
      e.preventDefault()
      const dy = lastY - e.touches[0].clientY
      rawProgress.current = clamp(rawProgress.current + dy * speed * 2, 0, 1)
      lastY = e.touches[0].clientY
    }
    window.addEventListener('wheel',      onWheel,      { passive:false })
    window.addEventListener('touchstart', onTouchStart, { passive:true  })
    window.addEventListener('touchmove',  onTouchMove,  { passive:false })
    let raf
    const smooth = () => {
      progress.current = lerp(progress.current, rawProgress.current, 0.05)
      raf = requestAnimationFrame(smooth)
    }
    raf = requestAnimationFrame(smooth)
    return () => {
      window.removeEventListener('wheel',      onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove',  onTouchMove)
      cancelAnimationFrame(raf)
    }
  }, [speed])

  return progress
}
