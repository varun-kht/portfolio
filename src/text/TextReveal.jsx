// src/text/TextReveal.jsx
// ── Staggered word reveal animation ──────────────────────
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Reveals text word by word with a stagger.
 * Wrap any text content in this for cinematic entry.
 *
 * @param {ReactNode} children
 * @param {boolean}   trigger  - set to true to start the animation
 * @param {number}    stagger  - delay between words (seconds)
 */
export default function TextReveal({ children, trigger = true, stagger = 0.04 }) {
  const ref = useRef()

  useEffect(() => {
    if (!trigger || !ref.current) return

    const words = ref.current.querySelectorAll('.reveal-word')
    if (!words.length) return

    gsap.fromTo(
      words,
      { opacity: 0, y: 12, filter: 'blur(4px)' },
      {
        opacity:  1,
        y:        0,
        filter:   'blur(0px)',
        duration: 0.5,
        stagger,
        ease:     'power2.out',
      }
    )
  }, [trigger, stagger])

  // Auto-wrap text children in span.reveal-word
  const wrapText = (text) =>
    text.split(' ').map((word, i) => (
      <span
        key={i}
        className="reveal-word"
        style={{ display: 'inline-block', opacity: 0, marginRight: '0.3em' }}
      >
        {word}
      </span>
    ))

  return (
    <div ref={ref}>
      {typeof children === 'string' ? wrapText(children) : children}
    </div>
  )
}
