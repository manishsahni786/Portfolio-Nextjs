'use client'

import { motion } from 'framer-motion'
import { usePrefersReducedMotion as useReducedMotion } from '@/hooks/useUniverseControls'
import { ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right'
  className?: string
}

export default function ScrollReveal({ children, delay = 0, direction = 'up', className }: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion()

  const directionMap = {
    up: { y: 24 },
    left: { x: -16 },
    right: { x: 16 },
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, ...directionMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : delay, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
