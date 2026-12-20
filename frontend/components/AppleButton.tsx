'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'

interface AppleButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  'aria-label'?: string
}

export default function AppleButton({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  'aria-label': ariaLabel,
}: AppleButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b456] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081321] disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-[#d8b456] text-[#081321] font-semibold hover:bg-[#e6c46c] active:brightness-95 shadow-lg shadow-[#d8b456]/15',
    secondary:
      'bg-white/5 text-white border border-white/10 hover:bg-white/10',
    ghost:
      'bg-transparent text-[#bdc8d6] hover:text-white hover:bg-white/5',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const content = (
    <>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </>
  )

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  )
}
