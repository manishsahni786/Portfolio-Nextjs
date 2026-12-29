'use client'

import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import type { UniverseCategoryId, ZoomCommand } from '@/types/skills-universe'
import type { LabelRefs } from '@/lib/three-label'
import SkillsUniverseScene from './SkillsUniverseScene'

interface UniverseCanvasProps {
  activeCategoryId: UniverseCategoryId | null
  selectedSkillId: string | null
  selectedCategoryId: string | null
  focusTarget: [number, number, number] | null
  focusNonce: number
  resetToken: number
  zoomCommand: ZoomCommand | null
  wheelZoomEnabled: boolean
  isMobile: boolean
  particleCount: number
  reducedMotion: boolean
  isVisible: boolean
  labelRefs: LabelRefs
  onSelectCategory: (id: UniverseCategoryId) => void
  onSelectSkill: (id: string) => void
  onFocusSkill: (id: string) => void
}

function InteractionGate({
  wheelZoomEnabled,
  touchAction,
}: {
  wheelZoomEnabled: boolean
  touchAction: string
}) {
  const { gl } = useThree()

  useEffect(() => {
    const el = gl.domElement
    const apply = () => {
      if (el.style.touchAction !== touchAction) el.style.touchAction = touchAction
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(el, { attributes: true, attributeFilter: ['style'] })
    return () => observer.disconnect()
  }, [gl, touchAction])

  useEffect(() => {
    if (wheelZoomEnabled) return
    const target = gl.domElement.parentElement ?? gl.domElement
    const onWheel = (e: WheelEvent) => {
      e.stopPropagation()
    }
    target.addEventListener('wheel', onWheel, { capture: true, passive: true })
    return () => target.removeEventListener('wheel', onWheel, { capture: true })
  }, [gl, wheelZoomEnabled])

  return null
}

export default function UniverseCanvas({
  activeCategoryId,
  selectedSkillId,
  selectedCategoryId,
  focusTarget,
  focusNonce,
  resetToken,
  zoomCommand,
  wheelZoomEnabled,
  isMobile,
  particleCount,
  reducedMotion,
  isVisible,
  labelRefs,
  onSelectCategory,
  onSelectSkill,
  onFocusSkill,
}: UniverseCanvasProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5])
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const max = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.75)
    setDpr([1, max])
  }, [])

  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const shouldRender = isVisible && tabVisible

  return (
    <Canvas
      dpr={dpr}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      camera={{
        position: [0, 2.5, 14],
        fov: 45,
        near: 0.1,
        far: 60,
      }}
      frameloop={shouldRender ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.setClearColor('#070d1f')
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <InteractionGate
        wheelZoomEnabled={wheelZoomEnabled}
        touchAction={isMobile ? 'pan-y' : 'none'}
      />
      <SkillsUniverseScene
        activeCategoryId={activeCategoryId}
        selectedSkillId={selectedSkillId}
        selectedCategoryId={selectedCategoryId}
        focusTarget={focusTarget}
        focusNonce={focusNonce}
        resetToken={resetToken}
        zoomCommand={zoomCommand}
        particleCount={particleCount}
        reducedMotion={reducedMotion}
        showCategoryLabels={!reducedMotion}
        labelRefs={labelRefs}
        onSelectCategory={onSelectCategory}
        onSelectSkill={onSelectSkill}
        onFocusSkill={onFocusSkill}
      />
    </Canvas>
  )
}
