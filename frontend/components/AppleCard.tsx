'use client'

import type { ReactNode } from 'react'

interface AppleCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
  style?: React.CSSProperties
  'aria-label'?: string
}

export default function AppleCard({
  children,
  className = '',
  hover = false,
  onClick,
  style,
  'aria-label': ariaLabel,
}: AppleCardProps) {
  const base = 'bg-surface border border-border rounded-xl transition duration-200 ease-apple--smooth'
  const hoverClasses = hover
    ? 'hover:border-white/20 hover:shadow-lg hover:shadow-black/30 hover:-translate-y-1'
    : ''

  const classes = `${base} ${hoverClasses} ${className}`

  if (onClick) {
    return (
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={onClick}
        style={style}
        className={`${classes} w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081321]`}
      >
        {children}
      </button>
    )
  }

  return (
    <div
      role={ariaLabel ? 'group' : undefined}
      aria-label={ariaLabel}
      style={style}
      className={classes}
    >
      {children}
    </div>
  )
}
