'use client'

import { UNIVERSE_CATEGORIES } from '@/data/skills-universe'
import type { UniverseCategoryId, UniverseSkill } from '@/types/skills-universe'
import { cn } from '@/lib/utils'

interface UniverseFallbackProps {
  filter: 'all' | UniverseCategoryId
  onSelectSkill: (id: string) => void
  onSelectCategory: (id: UniverseCategoryId) => void
  selectedSkillId?: string | null
  className?: string
}

export default function UniverseFallback({
  filter,
  onSelectSkill,
  onSelectCategory,
  selectedSkillId,
  className,
}: UniverseFallbackProps) {
  const categories =
    filter === 'all'
      ? UNIVERSE_CATEGORIES
      : UNIVERSE_CATEGORIES.filter((c) => c.id === filter)

  return (
    <div
      className={cn(
        'h-full overflow-y-auto rounded-2xl border border-white/10 bg-surface-2/80 p-4 sm:p-5',
        className,
      )}
    >
      <p className="text-sm text-zinc-400 mb-4">
        Interactive 3D view unavailable. Browse the technology constellation below.
      </p>
      <div className="space-y-5">
        {categories.map((cat) => (
          <div key={cat.id}>
            <button
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="text-left mb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded"
            >
              <h3 className="text-sm font-semibold" style={{ color: cat.accentColor }}>
                {cat.title}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 max-w-prose">{cat.description}</p>
            </button>
            <ul className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill: UniverseSkill) => (
                <li key={skill.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSkill(skill.id)}
                    className={cn(
                      'text-xs px-2.5 py-1 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60',
                      selectedSkillId === skill.id
                        ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-100'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25',
                    )}
                  >
                    {skill.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
