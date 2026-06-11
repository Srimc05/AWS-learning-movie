import React from 'react'

/**
 * Aceternity-inspired shimmer text with animated gradient.
 */
export default function GradientText({ children, className = '' }) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: 'linear-gradient(90deg, #ffffff 0%, #ff6b6b 40%, #ffffff 80%, #ff6b6b 100%)',
        backgroundSize: '200% auto',
        animation: 'gradientShift 4s linear infinite',
      }}
    >
      {children}
      <style>{`
        @keyframes gradientShift {
          0%   { background-position: 0%   center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </span>
  )
}
