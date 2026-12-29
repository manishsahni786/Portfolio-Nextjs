'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrefersReducedMotion as useReducedMotion } from '@/hooks/useUniverseControls'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { NAV_LINKS, LOGO } from '@/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()
  const { scrolled, progress } = useScrollProgress()
  const reducedMotion = useReducedMotion()

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="h-[2px] bg-white/[0.03]">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.7)]"
            style={{ scaleX: progress, transformOrigin: 'left' }}
          />
        </div>
      </div>
      <motion.nav
        initial={reducedMotion ? false : { y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        aria-label="Primary"
        className={cn(
          'fixed top-[2px] left-0 right-0 z-50 transition-all duration-300',
          scrolled || mobileOpen
            ? 'bg-[#050814]/85 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_10px_40px_rgba(2,6,23,0.45)]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => scrollTo('#home')}
              className="text-white font-bold text-xl tracking-tight rounded-lg px-1 py-0.5 focus-ring"
              aria-label="Back to top"
            >
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{LOGO.prefix}</span>
              {LOGO.tag}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{LOGO.suffix}</span>
            </button>
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative px-3 py-2 text-sm rounded-lg transition-colors focus-ring',
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 bg-blue-500/10 rounded-lg border border-blue-400/25 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                )
              })}
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors focus-ring"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-0 z-40 bg-[#050814]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-3 px-6 pt-16">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <motion.button
                    key={link.href}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reducedMotion ? 0 : i * 0.04 }}
                    onClick={() => scrollTo(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'w-full max-w-xs py-3 px-4 rounded-xl text-lg font-medium transition-all focus-ring',
                      isActive
                        ? 'text-white bg-blue-500/15 border border-blue-400/30 shadow-glow'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
                    )}
                  >
                    {link.label}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
