'use client'

import { useMemo } from 'react'
import { Line } from '@react-three/drei'
import {
  UNIVERSE_CATEGORIES,
  getSkillWorldPosition,
} from '@/data/skills-universe'
import type { UniverseCategoryId } from '@/types/skills-universe'

interface ConnectionLinesProps {
  activeCategoryId: UniverseCategoryId | null
  selectedSkillId: string | null
}

export default function ConnectionLines({
  activeCategoryId,
  selectedSkillId,
}: ConnectionLinesProps) {
  const hubLines = useMemo(
    () =>
      UNIVERSE_CATEGORIES.map((cat) => ({
        id: cat.id,
        color: cat.color,
        points: [
          [0, 0, 0] as [number, number, number],
          cat.position,
        ],
      })),
    [],
  )

  const skillLines = useMemo(
    () =>
      UNIVERSE_CATEGORIES.flatMap((cat) =>
        cat.skills.map((skill) => ({
          id: skill.id,
          categoryId: cat.id,
          color: cat.color,
          points: [cat.position, getSkillWorldPosition(cat, skill)] as [
            [number, number, number],
            [number, number, number],
          ],
        })),
      ),
    [],
  )

  return (
    <group>
      {hubLines.map((line) => {
        const active = !activeCategoryId || activeCategoryId === line.id
        return (
          <Line
            key={`hub-${line.id}`}
            points={line.points}
            color={line.color}
            transparent
            opacity={active ? 0.35 : 0.06}
            lineWidth={active ? 1.2 : 0.6}
          />
        )
      })}

      {skillLines.map((line) => {
        const inFilter = !activeCategoryId || activeCategoryId === line.categoryId
        const selected = selectedSkillId === line.id
        const opacity = !inFilter ? 0.04 : selected ? 0.55 : 0.18
        return (
          <Line
            key={`skill-${line.id}`}
            points={line.points}
            color={line.color}
            transparent
            opacity={opacity}
            lineWidth={selected ? 1.4 : 0.7}
          />
        )
      })}
    </group>
  )
}
