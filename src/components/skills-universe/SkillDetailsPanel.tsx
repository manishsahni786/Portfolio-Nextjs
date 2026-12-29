'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Briefcase, FlaskConical, X } from 'lucide-react'
import type { UniverseCategory, UniverseSkill } from '@/types/skills-universe'
import { scrollToProjects } from '@/hooks/useUniverseControls'
import { cn } from '@/lib/utils'

interface SkillDetailsPanelProps {
  skill: UniverseSkill | null
  category: UniverseCategory | null
  onClose: () => void
  className?: string
}

const LEVEL_META = {
  professional: {
    label: 'Professional experience',
    icon: Briefcase,
    className: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
  },
  project: {
    label: 'Project experience',
    icon: BookOpen,
    className: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/30',
  },
  learning: {
    label: 'Learning & experimentation',
    icon: FlaskConical,
    className: 'text-violet-300 bg-violet-500/10 border-violet-500/30',
  },
} as const

export default function SkillDetailsPanel({
  skill,
  category,
  onClose,
  className,
}: SkillDetailsPanelProps) {
  return (
    <aside
      className={cn(
        'relative flex flex-col rounded-2xl border border-blue-400/15 bg-surface-2/90 backdrop-blur-md overflow-hidden',
        className,
      )}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {!skill && !category ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-5 sm:p-6 flex flex-col gap-3 h-full"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400/80">Details</p>
            <h3 className="text-lg font-semibold text-white">Select a technology</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Click a category or technology node in the universe to see how I use it in real
              projects. Drag to rotate, pinch or use +/− to zoom.
            </p>
            <ul className="mt-2 space-y-2 text-sm text-zinc-500">
              <li>· Backend is the most prominent cluster</li>
              <li>· Violet nodes mark AI & agentic work</li>
              <li>· Learning topics are labeled clearly</li>
            </ul>
          </motion.div>
        ) : skill ? (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="p-5 sm:p-6 flex flex-col gap-4 h-full"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-1">
                  {category?.title ?? skill.categoryId}
                </p>
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Clear selection"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                <X size={16} />
              </button>
            </div>

            {(() => {
              const meta = LEVEL_META[skill.level]
              const Icon = meta.icon
              return (
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 self-start text-xs px-2.5 py-1 rounded-md border',
                    meta.className,
                  )}
                >
                  <Icon size={12} />
                  {meta.label}
                </span>
              )
            })()}

            <div>
              <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">
                Description
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">{skill.description}</p>
            </div>

            <div>
              <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">
                Experience
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">{skill.experience}</p>
            </div>

            {skill.relatedProjects.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                  Related projects
                </h4>
                <ul className="space-y-2">
                  {skill.relatedProjects.map((name) => (
                    <li key={name}>
                      <a
                        href="#projects"
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToProjects()
                        }}
                        className="group inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded"
                      >
                        <span className="underline-offset-2 group-hover:underline">{name}</span>
                        <ArrowRight
                          size={14}
                          className="opacity-60 group-hover:translate-x-0.5 transition-transform"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={category!.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="p-5 sm:p-6 flex flex-col gap-4 h-full"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-1">Category</p>
                <h3 className="text-xl font-semibold text-white" style={{ color: category!.accentColor }}>
                  {category!.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Clear selection"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{category!.description}</p>
            <div>
              <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                Technologies
              </h4>
              <ul className="flex flex-wrap gap-1.5">
                {category!.skills.map((s) => (
                  <li
                    key={s.id}
                    className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  )
}
