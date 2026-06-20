// src/ui/SocialLinks.jsx
import { useEffect, useRef } from 'react'
import { animateFinale } from '@/animation/gsapTimeline'
import { SOCIALS } from '@/data/socials'

export default function SocialLinks({ visible }) {
  const linksRef = useRef([])
  const didAnim  = useRef(false)

  useEffect(() => {
    if (visible && !didAnim.current && linksRef.current.length) {
      didAnim.current = true
      animateFinale(linksRef.current)
    }
    if (!visible) {
      didAnim.current = false
    }
  }, [visible])

  return (
    <div
      className="finale"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'all' : 'none' }}
    >
      <div className="finale__tagline">end of signal</div>
      <div className="finale__links">
        {SOCIALS.map((social, i) => (
          <a
            key={social.id}
            ref={(el) => (linksRef.current[i] = el)}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="finale__link"
            style={{
              opacity: 0,
              borderColor: `${social.color}22`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = social.color + '66'
              e.currentTarget.style.color       = '#fff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = social.color + '22'
              e.currentTarget.style.color       = ''
            }}
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  )
}
