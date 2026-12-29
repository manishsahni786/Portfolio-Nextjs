'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Experience } from '@/types'
import { Building2, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { cn } from '@/lib/utils'

interface ExperienceCardProps {
  experience: Experience
  index: number
}

const TAG_STYLES = [
  'bg-blue-500/10 text-blue-200 border-blue-400/20',
  'bg-cyan-500/10 text-cyan-200 border-cyan-400/20',
  'bg-indigo-500/10 text-indigo-200 border-indigo-400/20',
  'bg-violet-500/10 text-violet-200 border-violet-400/20',
]

const INITIAL_VISIBLE = 6

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const [expanded, setExpanded] = useState(false)
  const hasMore = experience.achievements.length > INITIAL_VISIBLE

  return (
    <ScrollReveal delay={index * 0.1} direction="up" className="relative">
      <span
        className="absolute -left-6 sm:-left-8 top-7 h-4 w-4 rounded-full bg-surface-2 border-2 border-blue-400 shadow-[0_0_16px_rgba(59,130,246,0.8)]"
        aria-hidden="true"
      />
      <motion.div
        className="relative rounded-2xl p-5 sm:p-7 bg-surface-2/70 backdrop-blur-md border border-white/[0.08] hover:border-blue-400/30 transition-colors shadow-card"
        whileHover={{ y: -3, boxShadow: '0 0 36px rgba(59,130,246,0.16)' }}
      >
        <div className="flex items-start gap-3.5 flex-wrap">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/15 text-blue-300 border border-blue-400/25 shrink-0">
            <Building2 size={20} />
          </div>
          <div className="flex-1 min-w-[180px]">
            <h3 className="text-white font-semibold text-lg">{experience.role}</h3>
            <p className="text-blue-300 font-medium text-sm">
              {experience.company}
              {experience.location ? <span className="text-slate-400"> · {experience.location}</span> : null}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-200 bg-blue-500/10 border border-blue-400/20 rounded-full px-3 py-1.5">
            <Calendar size={12} />
            {experience.duration}
          </div>
        </div>

        <ul className="space-y-2.5 mt-5">
          {experience.achievements.map((achievement, i) => (
            <li
              key={i}
              className={cn(
                'text-slate-400 text-sm leading-relaxed flex items-start gap-2.5',
                i >= INITIAL_VISIBLE && !expanded && 'hidden'
              )}
            >
              <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 rounded-lg px-2 py-1 -ml-2 transition-colors focus-ring"
          >
            {expanded ? (
              <>
                Show fewer highlights <ChevronUp size={14} />
              </>
            ) : (
              <>
                View all {experience.achievements.length} highlights <ChevronDown size={14} />
              </>
            )}
          </button>
        )}

        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/[0.06]">
          {experience.tech.map((t, i) => (
            <span
              key={t}
              className={`px-2.5 py-1 text-xs rounded-full border ${TAG_STYLES[i % TAG_STYLES.length]}`}
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </ScrollReveal>
  )
}
