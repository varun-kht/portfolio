// src/ui/Overlay.jsx  — Tunnel phase overlay (minimal)
import EnterHint  from './EnterHint'
import ProgressBar from './ProgressBar'
import { useScroll } from '@/hooks/useScroll'

export default function Overlay() {
  const scrollProgress = useScroll()
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:10 }}>
      <EnterHint scrollProgress={scrollProgress} />
      <ProgressBar scrollProgress={scrollProgress} />
    </div>
  )
}
