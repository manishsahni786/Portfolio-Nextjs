export type UniverseCategoryId =
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'ai'
  | 'cloud'
  | 'integrations'

export type ExperienceLevel = 'professional' | 'project' | 'learning'

export interface UniverseSkill {
  id: string
  name: string
  categoryId: UniverseCategoryId
  description: string
  experience: string
  relatedProjects: string[]
  /** Distinguishes hands-on professional use from ongoing learning */
  level: ExperienceLevel
  /** Optional offset from category center [theta, radius, height] */
  orbit?: [number, number, number]
}

export interface UniverseCategory {
  id: UniverseCategoryId
  title: string
  shortLabel: string
  description: string
  color: string
  accentColor: string
  /** Position relative to origin [x, y, z] */
  position: [number, number, number]
  skills: UniverseSkill[]
}

export type UniverseSelection =
  | { type: 'none' }
  | { type: 'category'; categoryId: UniverseCategoryId }
  | { type: 'skill'; skillId: string }

export interface ZoomCommand {
  delta: number
  nonce: number
}

export interface UniverseCameraState {
  position: [number, number, number]
  target: [number, number, number]
  distance: number
}

export const DEFAULT_CAMERA: UniverseCameraState = {
  position: [0, 2.5, 14],
  target: [0, 0, 0],
  distance: 14,
}
