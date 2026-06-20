// src/ui/ContentPanel.jsx
import { useEffect, useRef } from 'react'
import { fadeIn } from '@/animation/gsapTimeline'
import LivingText from '@/text/LivingText'

export default function ContentPanel({ section, onClose }) {
  const panelRef = useRef()

  useEffect(() => {
    if (panelRef.current) {
      panelRef.current.style.opacity = 0
      fadeIn(panelRef.current, 0.5)
    }
  }, [section?.id])

  if (!section) return null

  return (
    <div ref={panelRef} className="content-panel">
      <button className="content-panel__close" onClick={onClose}>
        close ×
      </button>

      <div style={{ marginBottom: '8px' }}>
        <span className="t-tag" style={{ color: section.color }}>
          {section.tag}
        </span>
      </div>

      <h2 className="t-title" style={{ marginBottom: '16px' }}>
        {section.label}
      </h2>

      <p className="t-sub" style={{ marginBottom: '20px' }}>
        {section.sub}
      </p>

      {/* Living text — cursor reactive */}
      <LivingText text={section.body} color={section.color} />
    </div>
  )
}
