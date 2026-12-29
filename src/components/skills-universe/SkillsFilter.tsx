'use client'

import { FILTER_OPTIONS } from '@/data/skills-universe'
import type { UniverseCategoryId } from '@/types/skills-universe'
import { cn } from '@/lib/utils'

interface SkillsFilterProps {
  active: 'all' | UniverseCategoryId
  onChange: (id: 'all' | UniverseCategoryId) => void
}

export default function SkillsFilter({ active, onChange }: SkillsFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter skills by category"
      className="flex flex-wrap gap-2 justify-center lg:justify-start"
    >
      {FILTER_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          aria-pressed={active === opt.id}
          onClick={() => onChange(opt.id)}
          className={cn(
            'px-3 py-1.5 text-xs sm:text-sm rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
            active === opt.id
              ? 'bg-gradient-to-r from-blue-500/25 to-cyan-500/20 text-blue-100 border-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.2)]'
              : 'bg-surface-2/70 text-slate-300 border-white/10 hover:border-blue-400/40 hover:text-white',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
