'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlowButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline'
  href?: string
  onClick?: () => void
  download?: string
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

export default function GlowButton({
  children,
  variant = 'primary',
  href,
  onClick,
  download,
  className,
  type = 'button',
  disabled,
}: GlowButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer focus-ring select-none',
    variant === 'primary' &&
      'bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 text-white border border-blue-400/30 shadow-glow hover:shadow-glow-lg',
    variant === 'outline' &&
      'border border-blue-400/30 bg-blue-500/[0.06] text-blue-100 hover:bg-blue-500/15 hover:border-cyan-400/50 hover:text-white hover:shadow-glow backdrop-blur-sm',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  const motionProps = {
    whileHover: disabled ? {} : { y: -2, scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={download ? undefined : '_blank'}
        rel={download ? undefined : 'noopener noreferrer'}
        download={download}
        aria-disabled={disabled || undefined}
        className={baseClasses}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
