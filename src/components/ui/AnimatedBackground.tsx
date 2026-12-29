'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  color: string
}

const COLORS = ['96, 165, 250', '34, 211, 238', '167, 139, 250']

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationId = 0
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let lastTime = 0
    let tabVisible = document.visibilityState === 'visible'

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = q.x - p.x
          const dy = q.y - p.y
          const distSq = dx * dx + dy * dy
          if (distSq < 12100) {
            const alpha = 0.045 * (1 - Math.sqrt(distSq) / 110)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(44, Math.floor((width * height) / 34000))
      particles = Array.from({ length: count }, (_, i) => ({
        x: ((i * 97.13) % 1) * width || Math.random() * width,
        y: ((i * 53.71) % 1) * height || Math.random() * height,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        radius: Math.random() * 1.3 + 0.7,
        alpha: Math.random() * 0.3 + 0.12,
        color: COLORS[i % COLORS.length],
      }))
      draw()
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000 || 0.016, 0.05)
      lastTime = now
      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0
      }
      draw()
    }

    const loop = (now: number) => {
      animationId = 0
      if (!tabVisible || reducedMotion) return
      tick(now)
      animationId = requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (reducedMotion || !tabVisible || animationId) return
      lastTime = performance.now()
      animationId = requestAnimationFrame(loop)
    }

    const stopLoop = () => {
      if (animationId) cancelAnimationFrame(animationId)
      animationId = 0
    }

    const onVisibility = () => {
      tabVisible = document.visibilityState === 'visible'
      if (tabVisible) startLoop()
      else stopLoop()
    }

    resize()
    startLoop()

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stopLoop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_14%,rgba(59,130,246,0.13),transparent_46%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_78%,rgba(139,92,246,0.10),transparent_46%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_50%,rgba(34,211,238,0.04),transparent_55%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="bg-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#60a5fa" strokeWidth="0.6" />
          </pattern>
          <radialGradient id="bg-grid-fade" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="bg-grid-mask">
            <rect width="100%" height="100%" fill="url(#bg-grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-grid)" mask="url(#bg-grid-mask)" />
      </svg>
    </div>
  )
}
