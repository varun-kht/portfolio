// src/text/WordParticle.jsx
// ── A word that dissolves into particles on mouse leave ───
import { useRef, useState } from 'react'
import { useVariableFont }  from './useVariableFont'

/**
 * A single word that:
 * 1. Reacts to cursor proximity (weight axis)
 * 2. Dissolves to near-invisible when cursor leaves
 * 3. Snaps back when cursor returns
 *
 * Used in the content panel body text for extra life.
 */
export default function WordParticle({ word, color = '#7b8fff' }) {
  const ref    = useRef()
  const weight = useVariableFont(ref, { min: 300, max: 650, radius: 90 })
  const [dissolving, setDissolving] = useState(false)

  const proximity = (weight - 300) / 350  // 0–1

  return (
    <span
      ref={ref}
      style={{
        display:              'inline-block',
        marginRight:          '0.35em',
        fontVariationSettings: `'wght' ${weight}`,
        color:    proximity > 0.3 ? '#ffffff' : color,
        opacity:  dissolving ? 0.1 : (0.4 + proximity * 0.6),
        filter:   `blur(${dissolving ? 2 : 0}px)`,
        transition: [
          'color 0.2s ease',
          'opacity 0.4s ease',
          'filter 0.4s ease',
          'font-variation-settings 0.12s ease',
        ].join(', '),
        cursor: 'none',
      }}
      onMouseEnter={() => setDissolving(false)}
      onMouseLeave={() => setDissolving(true)}
    >
      {word}
    </span>
  )
}
