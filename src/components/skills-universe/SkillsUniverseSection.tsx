'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSkillSelection } from '@/hooks/useSkillSelection'
import {
  useIsMobileViewport,
  useParticleBudget,
  usePrefersReducedMotion,
  useUniverseVisibility,
  useWebGLSupport,
} from '@/hooks/useUniverseControls'
import { UNIVERSE_CATEGORIES } from '@/data/skills-universe'
import type { UniverseCategoryId, ZoomCommand } from '@/types/skills-universe'
import SkillsFilter from './SkillsFilter'
import SkillDetailsPanel from './SkillDetailsPanel'
import UniverseControls from './UniverseControls'
import UniverseFallback from './UniverseFallback'
import UniverseErrorBoundary from './UniverseErrorBoundary'
import { NodeTooltipCard } from './NodeTooltip'
import { labelRefCallback, type LabelElementMap } from '@/lib/three-label'

const UNIVERSE_LABEL_SKILLS = UNIVERSE_CATEGORIES.flatMap((cat) =>
  cat.skills.map((skill) => ({ skill, category: cat })),
)

const UniverseCanvas = dynamic(() => import('./UniverseCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#070d1f]">
      <div className="text-sm text-slate-400 animate-pulse">Loading Skills Universe…</div>
    </div>
  ),
})

export default function SkillsUniverseSection() {
  const {
    selection,
    filter,
    focusTarget,
    focusNonce,
    resetToken,
    selectedCategory,
    selectedSkill,
    activeCategoryId,
    selectCategory,
    selectSkill,
    setFilterOnly,
    clearSelection,
    resetUniverse,
  } = useSkillSelection()

  const containerRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<LabelElementMap>({})
  const isVisible = useUniverseVisibility(containerRef)
  const webgl = useWebGLSupport()
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobileViewport()
  const isCompactPanel = useIsMobileViewport(1024)
  const particleCount = useParticleBudget()
  const [zoomCommand, setZoomCommand] = useState<ZoomCommand | null>(null)
  const zoomNonceRef = useRef(0)
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const [forceFallback, setForceFallback] = useState(false)

  const bumpZoom = useCallback((delta: number) => {
    zoomNonceRef.current += 1
    setZoomCommand({ delta, nonce: zoomNonceRef.current })
  }, [])

  useEffect(() => {
    if (!isCompactPanel) setPanelOpen(false)
  }, [isCompactPanel])

  useEffect(() => {
    if (!panelOpen || !isCompactPanel) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [panelOpen, isCompactPanel])

  const handleSelectSkill = useCallback(
    (id: string) => {
      selectSkill(id, false)
      if (isCompactPanel) setPanelOpen(true)
    },
    [selectSkill, isCompactPanel],
  )

  const handleSelectCategory = useCallback(
    (id: UniverseCategoryId) => {
      selectCategory(id, true)
      if (isCompactPanel) setPanelOpen(true)
    },
    [selectCategory, isCompactPanel],
  )

  const handleFocusSkill = useCallback(
    (id: string) => {
      selectSkill(id, true)
      if (isCompactPanel) setPanelOpen(true)
    },
    [selectSkill, isCompactPanel],
  )

  const selectedCategoryId =
    selection.type === 'category'
      ? selection.categoryId
      : selectedSkill?.categoryId ?? null

  const showFallback = webgl === false || forceFallback
  const use3d = webgl === true && !forceFallback

  const fallbackView = (
    <UniverseFallback
      filter={filter}
      onSelectSkill={handleSelectSkill}
      onSelectCategory={handleSelectCategory}
      selectedSkillId={selectedSkill?.id}
      className="h-full"
    />
  )

  return (
    <div className="space-y-6">
      <div className="text-center lg:text-left space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-400/90">
          Explore My Tech Stack
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-white">Interactive Skills Universe</h3>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0">
          Explore the technologies, tools, and engineering concepts I use to build scalable
          applications, backend systems, and AI-powered experiences.
        </p>
        <p className="text-xs text-slate-500">
          Drag to rotate · Click a node to explore · Pinch or +/− to zoom
          {!isMobile && ' · Toggle scroll-wheel zoom to use your mouse wheel'}
        </p>
      </div>

      <SkillsFilter active={filter} onChange={setFilterOnly} />

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] gap-4 lg:gap-5 items-stretch">
        <div
          ref={containerRef}
          className="relative rounded-2xl border border-blue-400/15 overflow-hidden bg-[#070d1f] shadow-card"
          style={{
            minHeight: isMobile ? 360 : 520,
            height: isMobile ? 'min(62vh, 480px)' : 560,
          }}
        >
          {use3d ? (
            <UniverseErrorBoundary
              fallback={
                <div className="h-full">
                  {fallbackView}
                  <p className="absolute bottom-3 left-3 right-3 text-center text-[11px] text-slate-500">
                    3D view unavailable — showing accessible skill list.
                  </p>
                </div>
              }
            >
              <UniverseCanvas
                activeCategoryId={activeCategoryId}
                selectedSkillId={selectedSkill?.id ?? null}
                selectedCategoryId={selectedCategoryId}
                focusTarget={focusTarget}
                focusNonce={focusNonce}
                resetToken={resetToken}
                zoomCommand={zoomCommand}
                wheelZoomEnabled={wheelZoomEnabled}
                isMobile={isMobile}
                particleCount={particleCount}
                reducedMotion={reducedMotion}
                isVisible={isVisible}
                labelRefs={labelRefs}
                onSelectCategory={handleSelectCategory}
                onSelectSkill={handleSelectSkill}
                onFocusSkill={handleFocusSkill}
              />
            </UniverseErrorBoundary>
          ) : showFallback ? (
            fallbackView
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-sm text-slate-400 animate-pulse">Preparing 3D scene…</div>
            </div>
          )}

          {use3d && (
            <div
              className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
              aria-hidden="true"
            >
              <div
                ref={labelRefCallback(labelRefs, 'u-central')}
                className="absolute left-0 top-0 select-none pointer-events-none"
                style={{ visibility: 'hidden' }}
              >
                <div
                  className="text-center select-none"
                >
                  <div
                    className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-white"
                    style={{ textShadow: '0 0 12px rgba(14,165,233,0.5)' }}
                  >
                    MS
                  </div>
                </div>
              </div>

              <div
                ref={labelRefCallback(labelRefs, 'u-central-tip')}
                className="absolute left-0 top-0 pointer-events-none"
                style={{ visibility: 'hidden', display: 'none', marginTop: '-28px' }}
              >
                <NodeTooltipCard
                  label="Manish Sahni"
                  sublabel="Software Engineer"
                  color="#38bdf8"
                />
              </div>

              {UNIVERSE_CATEGORIES.map((cat) => (
                <div key={`label-${cat.id}`}>
                  <div
                    ref={labelRefCallback(labelRefs, `u-cat-${cat.id}`)}
                    className="absolute left-0 top-0 pointer-events-none"
                    style={{ visibility: 'hidden' }}
                  >
                    <div
                      className="whitespace-nowrap text-[10px] sm:text-[11px] font-medium tracking-wide px-2 py-0.5 rounded-md"
                      style={{
                        color: cat.accentColor,
                        background: 'rgba(7,13,31,0.82)',
                        border: `1px solid ${cat.color}44`,
                        opacity: !activeCategoryId || activeCategoryId === cat.id ? 1 : 0.35,
                      }}
                    >
                      {cat.shortLabel}
                    </div>
                  </div>

                  <div
                    ref={labelRefCallback(labelRefs, `u-cattip-${cat.id}`)}
                    className="absolute left-0 top-0 pointer-events-none"
                    style={{ visibility: 'hidden', display: 'none', marginTop: '-28px' }}
                  >
                    <NodeTooltipCard
                      label={cat.title}
                      sublabel={`${cat.skills.length} technologies`}
                      color={cat.color}
                    />
                  </div>
                </div>
              ))}

              {UNIVERSE_LABEL_SKILLS.map(({ skill, category }) => {
                const isLearning = skill.level === 'learning'
                return (
                  <div
                    key={`skiltip-${skill.id}`}
                    ref={labelRefCallback(labelRefs, `u-skiltip-${skill.id}`)}
                    className="absolute left-0 top-0 pointer-events-none"
                    style={{ visibility: 'hidden', display: 'none', marginTop: '-28px' }}
                  >
                    <NodeTooltipCard
                      label={skill.name}
                      sublabel={isLearning ? 'Learning' : category.shortLabel}
                      color={isLearning ? '#a78bfa' : category.color}
                    />
                  </div>
                )
              })}
            </div>
          )}

          <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
            {use3d && (
              <button
                type="button"
                onClick={() => setForceFallback(true)}
                className="inline-flex px-2.5 py-1.5 text-[11px] rounded-lg bg-surface/85 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white hover:border-blue-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
              >
                List view
              </button>
            )}
            {forceFallback && webgl && (
              <button
                type="button"
                onClick={() => setForceFallback(false)}
                className="inline-flex px-2.5 py-1.5 text-[11px] rounded-lg bg-blue-500/20 backdrop-blur-md border border-blue-400/40 text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
              >
                3D view
              </button>
            )}
          </div>

          {use3d && (
            <div className="absolute bottom-3 right-3 z-10">
              <UniverseControls
                onZoomIn={() => bumpZoom(-1.5)}
                onZoomOut={() => bumpZoom(1.5)}
                onReset={() => {
                  resetUniverse()
                  setPanelOpen(false)
                }}
                wheelZoomEnabled={wheelZoomEnabled}
                onToggleWheelZoom={() => setWheelZoomEnabled((v) => !v)}
              />
            </div>
          )}

          {isCompactPanel && (selectedSkill || selectedCategory) && !panelOpen && (
            <button
              type="button"
              onClick={() => setPanelOpen(true)}
              className="absolute bottom-3 left-3 z-10 px-3.5 py-2 text-xs rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-100 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
            >
              View details
            </button>
          )}
        </div>

        <SkillDetailsPanel
          skill={selectedSkill}
          category={selectedCategory}
          onClose={clearSelection}
          className="hidden lg:flex min-h-[560px]"
        />
      </div>

      {isCompactPanel && panelOpen && (selectedSkill || selectedCategory) && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Skill details"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Close details"
            onClick={() => setPanelOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[70vh] rounded-t-2xl overflow-hidden shadow-2xl bg-surface-2">
            <SkillDetailsPanel
              skill={selectedSkill}
              category={selectedCategory}
              onClose={() => {
                setPanelOpen(false)
                clearSelection()
              }}
              className="max-h-[70vh] overflow-y-auto rounded-t-2xl rounded-b-none border-b-0"
            />
          </div>
        </div>
      )}

      <details className="group rounded-2xl border border-white/10 bg-surface-2/60 open:bg-surface-2/80">
        <summary className="cursor-pointer list-none px-4 sm:px-5 py-3.5 text-sm text-slate-300 hover:text-white flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 rounded-2xl">
          <span>Browse skills as a list</span>
          <span className="text-xs text-slate-500 group-open:hidden">Accessible alternative</span>
        </summary>
        <div className="px-4 sm:px-5 pb-5 space-y-5 border-t border-white/5 pt-4">
          {UNIVERSE_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h4 className="text-sm font-semibold mb-1" style={{ color: cat.accentColor }}>
                {cat.title}
              </h4>
              <p className="text-xs text-slate-500 mb-2 max-w-3xl">{cat.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSkill(s.id)}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 hover:border-blue-400/40 hover:text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                    >
                      {s.name}
                      {s.level === 'learning' ? ' · learning' : ''}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}
