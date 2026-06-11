import React, { useRef } from 'react'

/**
 * Aceternity-inspired spotlight card.
 * A subtle radial glow follows the mouse inside the card.
 */
export default function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width)  * 100
    const y = ((e.clientY - rect.top)  / rect.height) * 100
    ref.current.style.setProperty('--mouse-x', `${x}%`)
    ref.current.style.setProperty('--mouse-y', `${y}%`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  )
}
