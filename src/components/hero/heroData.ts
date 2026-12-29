export interface HeroTechItem {
  id: string
  label: string
  detail: string
  color: string
  /** Orbit index: 0 = inner, 1 = middle, 2 = outer */
  orbit: 0 | 1 | 2
  /** Initial angle offset within its orbit (radians) */
  angleOffset: number
}

export interface HeroOrbit {
  radius: number
  speed: number
  tilt: [number, number, number]
  color: string
}

export const HERO_ORBITS: HeroOrbit[] = [
  { radius: 2.05, speed: 0.4, tilt: [0.62, 0.15, -0.26], color: '#22d3ee' },
  { radius: 2.5, speed: -0.29, tilt: [-0.5, -0.12, 0.34], color: '#3b82f6' },
  { radius: 2.95, speed: 0.21, tilt: [0.8, 0.22, -0.12], color: '#8b5cf6' },
]

export const HERO_TECH_ITEMS: HeroTechItem[] = [
  { id: 'nodejs', label: 'Node.js', detail: 'Backend runtime', color: '#22d3ee', orbit: 0, angleOffset: 0.3 },
  { id: 'react', label: 'React', detail: 'UI engineering', color: '#38bdf8', orbit: 0, angleOffset: Math.PI + 0.3 },
  { id: 'typescript', label: 'TypeScript', detail: 'Type-safe code', color: '#60a5fa', orbit: 1, angleOffset: 0.2 },
  { id: 'mongodb', label: 'MongoDB', detail: 'Document data', color: '#818cf8', orbit: 1, angleOffset: (Math.PI * 2) / 3 + 0.2 },
  { id: 'docker', label: 'Docker', detail: 'Containers', color: '#3b82f6', orbit: 1, angleOffset: (Math.PI * 4) / 3 + 0.2 },
  { id: 'redis', label: 'Redis', detail: 'Caching & queues', color: '#a78bfa', orbit: 2, angleOffset: 0.8 },
  { id: 'aws', label: 'AWS', detail: 'Cloud infra', color: '#8b5cf6', orbit: 2, angleOffset: Math.PI + 0.8 },
]
