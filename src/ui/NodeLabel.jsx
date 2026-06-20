// src/ui/NodeLabel.jsx
import { useEffect, useRef } from 'react'
import { animateNodeLabel, hideNodeLabel } from '@/animation/gsapTimeline'

export default function NodeLabel({ section, onExpand }) {
  const tagRef   = useRef()
  const titleRef = useRef()
  const subRef   = useRef()
  const prevId   = useRef(null)

  useEffect(() => {
    if (section && section.id !== prevId.current) {
      prevId.current = section.id
      animateNodeLabel(tagRef.current, titleRef.current, subRef.current)
    } else if (!section && prevId.current) {
      prevId.current = null
      hideNodeLabel(tagRef.current, titleRef.current, subRef.current)
    }
  }, [section])

  return (
    <div
      className="node-label"
      style={{ opacity: 0 }}
      onClick={section ? onExpand : undefined}
      style={{ cursor: section ? 'pointer' : 'default' }}
    >
      <div ref={tagRef}   className="node-label__tag"   style={{ opacity: 0 }}>
        {section?.tag}
      </div>
      <div ref={titleRef} className="node-label__title" style={{ opacity: 0 }}>
        {section?.label}
      </div>
      <div ref={subRef}   className="node-label__sub"   style={{ opacity: 0 }}>
        {section?.sub}
      </div>
      {section && (
        <div style={{
          fontSize: '9px',
          letterSpacing: '3px',
          color: 'rgba(255,255,255,0.2)',
          marginTop: '16px',
          textTransform: 'uppercase',
        }}>
          click to expand
        </div>
      )}
    </div>
  )
}
