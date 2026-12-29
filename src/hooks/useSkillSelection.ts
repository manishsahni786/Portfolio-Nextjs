'use client'

import { useCallback, useMemo, useState } from 'react'
import {
  CATEGORY_BY_ID,
  SKILL_BY_ID,
  UNIVERSE_CATEGORIES,
  getSkillWorldPosition,
} from '@/data/skills-universe'
import type {
  UniverseCategory,
  UniverseCategoryId,
  UniverseSelection,
  UniverseSkill,
} from '@/types/skills-universe'

export function useSkillSelection() {
  const [selection, setSelection] = useState<UniverseSelection>({ type: 'none' })
  const [filter, setFilter] = useState<'all' | UniverseCategoryId>('all')
  const [focusTarget, setFocusTarget] = useState<[number, number, number] | null>(null)
  const [focusNonce, setFocusNonce] = useState(0)
  const [resetToken, setResetToken] = useState(0)

  const selectedCategory: UniverseCategory | null = useMemo(() => {
    if (selection.type === 'category') return CATEGORY_BY_ID[selection.categoryId]
    if (selection.type === 'skill') {
      const skill = SKILL_BY_ID[selection.skillId]
      return skill ? CATEGORY_BY_ID[skill.categoryId] : null
    }
    return null
  }, [selection])

  const selectedSkill: UniverseSkill | null = useMemo(() => {
    if (selection.type !== 'skill') return null
    return SKILL_BY_ID[selection.skillId] ?? null
  }, [selection])

  /** Only dim/emphasize when a category filter is active — never while All Skills */
  const activeCategoryId: UniverseCategoryId | null = filter === 'all' ? null : filter

  const focusOn = useCallback((target: [number, number, number]) => {
    setFocusTarget(target)
    setFocusNonce((n) => n + 1)
  }, [])

  const selectCategory = useCallback(
    (categoryId: UniverseCategoryId, focus = true) => {
      const cat = CATEGORY_BY_ID[categoryId]
      setSelection({ type: 'category', categoryId })
      setFilter(categoryId)
      if (focus && cat) focusOn([...cat.position])
    },
    [focusOn],
  )

  const selectSkill = useCallback(
    (skillId: string, focus = false) => {
      const skill = SKILL_BY_ID[skillId]
      if (!skill) return
      const cat = CATEGORY_BY_ID[skill.categoryId]
      setSelection({ type: 'skill', skillId })
      setFilter(skill.categoryId)
      if (focus && cat) focusOn(getSkillWorldPosition(cat, skill))
    },
    [focusOn],
  )

  const setFilterOnly = useCallback(
    (id: 'all' | UniverseCategoryId) => {
      setFilter(id)
      if (id === 'all') {
        setSelection({ type: 'none' })
        setFocusTarget(null)
        setResetToken((t) => t + 1)
      } else {
        const cat = CATEGORY_BY_ID[id]
        setSelection({ type: 'category', categoryId: id })
        if (cat) focusOn([...cat.position])
      }
    },
    [focusOn],
  )

  const clearSelection = useCallback(() => {
    setSelection({ type: 'none' })
    setFilter('all')
    setFocusTarget(null)
    setResetToken((t) => t + 1)
  }, [])

  const resetUniverse = useCallback(() => {
    setSelection({ type: 'none' })
    setFilter('all')
    setFocusTarget(null)
    setResetToken((t) => t + 1)
  }, [])

  return {
    selection,
    filter,
    focusTarget,
    focusNonce,
    resetToken,
    selectedCategory,
    selectedSkill,
    activeCategoryId,
    categories: UNIVERSE_CATEGORIES,
    selectCategory,
    selectSkill,
    setFilterOnly,
    clearSelection,
    resetUniverse,
  }
}

export type SkillSelectionApi = ReturnType<typeof useSkillSelection>
