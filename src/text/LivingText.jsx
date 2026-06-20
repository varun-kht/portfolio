// src/text/LivingText.jsx
// ── Cursor-reactive text — words gain weight as you hover ─
import { useRef } from 'react'
import { useVariableFont } from './useVariableFont'

/**
 * Splits text into individual words, each reacting to cursor proximity.
 * Requires InterVariable.woff2 in /public/fonts/
 *
 * @param {string} text  - paragraph text
 * @param {string} color - accent color for hover highlight
 */
export default function LivingText({ text, color = '#7b8fff' }) {
  const containerRef = useRef()
  const words = text.split(/\s+/)

  return (
    <p
      ref={containerRef}
      className="t-body"
      style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.35em', lineHeight: 1.85 }}
    >
      {words.map((word, i) => (
        <Word key={i} word={word} color={color} />
      ))}
    </p>
  )
}

function Word({ word, color }) {
  const ref    = useRef()
  const weight = useVariableFont(ref, { min: 300, max: 600, radius: 80 })

  return (
    <span
      ref={ref}
      className="living-word"
      style={{
        '--font-weight':   weight,
        fontVariationSettings: `'wght' ${weight}`,
        color: weight > 400 ? color : 'rgba(255,255,255,0.65)',
        transition: 'color 0.2s ease, font-variation-settings 0.15s ease',
      }}
    >
      {word}
    </span>
  )
}
