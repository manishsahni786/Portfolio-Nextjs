'use client'

import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import type { LabelRefs } from '@/lib/three-label'
import DeveloperIdentity from './DeveloperIdentity'

interface HeroCanvasProps {
  reducedMotion: boolean
  isMobile: boolean
  isVisible: boolean
  labelRefs: LabelRefs
  hoveredId: string | null
  onHoverChange: (id: string | null) => void
}

export default function HeroCanvas({
  reducedMotion,
  isMobile,
  isVisible,
  labelRefs,
  hoveredId,
  onHoverChange,
}: HeroCanvasProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5])
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const max = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75)
    setDpr([1, max])
  }, [isMobile])

  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const frameloop = reducedMotion ? 'demand' : isVisible && tabVisible ? 'always' : 'never'

  return (
    <Canvas
      dpr={dpr}
      frameloop={frameloop}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      camera={{ position: [0, 0.2, 9.5], fov: 42, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.domElement.style.touchAction = 'pan-y'
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <DeveloperIdentity
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          labelRefs={labelRefs}
          hoveredId={hoveredId}
          onHoverChange={onHoverChange}
        />
      </Suspense>
    </Canvas>
  )
}
