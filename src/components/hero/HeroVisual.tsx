'use client'

import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import { MousePointer2 } from 'lucide-react'
import UniverseErrorBoundary from '@/components/skills-universe/UniverseErrorBoundary'
import {
  useIsMobileViewport,
  usePrefersReducedMotion,
  useUniverseVisibility,
  useWebGLSupport,
} from '@/hooks/useUniverseControls'
import { labelRefCallback, type LabelElementMap } from '@/lib/three-label'
import { HERO_TECH_ITEMS } from './heroData'
import HeroFallbackVisual from './HeroFallbackVisual'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => <HeroFallbackVisual />,
})

export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<LabelElementMap>({})
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const webgl = useWebGLSupport()
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobileViewport()
  const isVisible = useUniverseVisibility(containerRef)

  const show3d = webgl === true

  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.2),rgba(139,92,246,0.12)_45%,transparent_72%)] blur-2xl pointer-events-none" aria-hidden="true" />

      <div
        ref={containerRef}
        className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/[0.06] bg-[radial-gradient(circle_at_50%_45%,rgba(30,64,175,0.16),rgba(10,16,36,0.35)_58%,transparent_85%)]"
      >
        {show3d ? (
          <UniverseErrorBoundary fallback={<HeroFallbackVisual />}>
            <HeroCanvas
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              isVisible={isVisible}
              labelRefs={labelRefs}
              hoveredId={hoveredId}
              onHoverChange={setHoveredId}
            />
          </UniverseErrorBoundary>
        ) : (
          <HeroFallbackVisual />
        )}

        {show3d && (
          <div
            className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={labelRefCallback(labelRefs, 'hero-core')}
              className="absolute left-0 top-0 select-none pointer-events-none"
              style={{ visibility: 'hidden' }}
            >
              <div className="rounded-2xl border border-white/20 bg-[#071027]/65 px-4 py-2 text-center backdrop-blur-md shadow-[0_0_36px_rgba(59,130,246,0.45)]">
                <div className="bg-gradient-to-r from-blue-200 via-white to-cyan-200 bg-clip-text text-[26px] font-extrabold tracking-[0.18em] pl-[0.18em] text-transparent leading-tight">
                  MS
                </div>
                <div className="text-[8px] font-medium uppercase tracking-[0.26em] text-blue-200/80 mt-0.5">
                  Developer
                </div>
              </div>
            </div>

            {HERO_TECH_ITEMS.map((item) => {
              const hovered = hoveredId === item.id
              return (
                <div
                  key={item.id}
                  ref={labelRefCallback(labelRefs, item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
                  className={`pointer-events-auto absolute left-0 top-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium transition-[background-color,border-color,box-shadow] duration-200 select-none ${
                    hovered
                      ? 'bg-[#101d42]/95 text-white shadow-[0_0_24px_rgba(59,130,246,0.45)]'
                      : 'bg-[#0a1024]/85 text-slate-100 border-blue-400/25 shadow-[0_4px_16px_rgba(2,6,23,0.55)]'
                  }`}
                  style={{ visibility: 'hidden', ...(hovered ? { borderColor: item.color } : {}) }}
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
                    />
                    {item.label}
                  </span>
                  {hovered && (
                    <span className="block text-[9px] text-blue-200/80 mt-0.5">{item.detail}</span>
                  )}
                </div>
              )
            })}
          </div>
        )}

        <ul className="sr-only">
          {HERO_TECH_ITEMS.map((tech) => (
            <li key={tech.id}>{tech.label}</li>
          ))}
        </ul>

        {!isMobile && show3d && !reducedMotion && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-surface/60 px-3 py-1 text-[11px] text-slate-400 backdrop-blur-md whitespace-nowrap">
            <MousePointer2 size={12} className="text-cyan-400" />
            Hover a tech node · Move cursor to tilt
          </div>
        )}
      </div>
    </div>
  )
}
