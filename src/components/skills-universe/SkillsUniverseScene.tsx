'use client'

import { Suspense } from 'react'
import { UNIVERSE_CATEGORIES } from '@/data/skills-universe'
import type { UniverseCategoryId, ZoomCommand } from '@/types/skills-universe'
import type { LabelRefs } from '@/lib/three-label'
import CentralIdentityNode from './CentralIdentityNode'
import CategoryNode from './CategoryNode'
import TechnologyNode from './TechnologyNode'
import ConnectionLines from './ConnectionLines'
import ParticleField from './ParticleField'
import UniverseCamera from './UniverseCamera'

interface SkillsUniverseSceneProps {
  activeCategoryId: UniverseCategoryId | null
  selectedSkillId: string | null
  selectedCategoryId: string | null
  focusTarget: [number, number, number] | null
  focusNonce: number
  resetToken: number
  zoomCommand: ZoomCommand | null
  particleCount: number
  reducedMotion: boolean
  showCategoryLabels: boolean
  labelRefs: LabelRefs
  onSelectCategory: (id: UniverseCategoryId) => void
  onSelectSkill: (id: string) => void
  onFocusSkill: (id: string) => void
}

export default function SkillsUniverseScene({
  activeCategoryId,
  selectedSkillId,
  selectedCategoryId,
  focusTarget,
  focusNonce,
  resetToken,
  zoomCommand,
  particleCount,
  reducedMotion,
  showCategoryLabels,
  labelRefs,
  onSelectCategory,
  onSelectSkill,
  onFocusSkill,
}: SkillsUniverseSceneProps) {
  const dimCentral = !!activeCategoryId

  return (
    <>
      <color attach="background" args={['#070d1f']} />
      <fog attach="fog" args={['#070d1f', 16, 32]} />

      <ambientLight intensity={0.45} />
      <pointLight position={[6, 8, 4]} intensity={45} distance={32} decay={2} color="#93c5fd" />
      <pointLight position={[-5, -3, -4]} intensity={35} distance={32} decay={2} color="#c4b5fd" />
      <directionalLight position={[0, 5, 2]} intensity={1.1} color="#e2e8f0" />

      <UniverseCamera
        focusTarget={focusTarget}
        focusNonce={focusNonce}
        resetToken={resetToken}
        zoomCommand={zoomCommand}
        reducedMotion={reducedMotion}
      />

      <Suspense fallback={null}>
        <CentralIdentityNode
          reducedMotion={reducedMotion}
          dimmed={dimCentral}
          labelRefs={labelRefs}
        />

        <ConnectionLines
          activeCategoryId={activeCategoryId}
          selectedSkillId={selectedSkillId}
        />

        {UNIVERSE_CATEGORIES.map((cat) => {
          const isActive = !activeCategoryId || activeCategoryId === cat.id
          const isSelected = selectedCategoryId === cat.id
          return (
            <CategoryNode
              key={cat.id}
              category={cat}
              selected={isSelected}
              emphasized={isActive && !!activeCategoryId}
              dimmed={!isActive}
              showLabel={showCategoryLabels}
              reducedMotion={reducedMotion}
              labelRefs={labelRefs}
              onSelect={() => onSelectCategory(cat.id)}
            />
          )
        })}

        {UNIVERSE_CATEGORIES.map((cat) => {
          const catActive = !activeCategoryId || activeCategoryId === cat.id
          return cat.skills.map((skill) => (
            <TechnologyNode
              key={skill.id}
              skill={skill}
              category={cat}
              selected={selectedSkillId === skill.id}
              emphasized={catActive && !!activeCategoryId}
              dimmed={!catActive}
              labelRefs={labelRefs}
              onSelect={() => onSelectSkill(skill.id)}
              onFocus={() => onFocusSkill(skill.id)}
            />
          ))
        })}

        <ParticleField count={particleCount} reducedMotion={reducedMotion} />
      </Suspense>
    </>
  )
}
