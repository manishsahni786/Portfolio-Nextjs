'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { usePrefersReducedMotion as useReducedMotion } from '@/hooks/useUniverseControls'
import { Project } from '@/types'
import { ExternalLink, Github, Sparkles, ArrowUpRight, Layers, Cpu, Globe } from 'lucide-react'
import { PROJECT_CATEGORY_COLORS } from '@/constants'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
  onOpenDetails: (project: Project) => void
}

const BANNER_STYLES: Record<Project['category'], string> = {
  ai: 'from-violet-600/25 via-indigo-900/25 to-surface-2',
  backend: 'from-blue-600/25 via-blue-900/20 to-surface-2',
  fullstack: 'from-cyan-500/20 via-blue-900/20 to-surface-2',
}

const BANNER_LABELS: Record<Project['category'], string> = {
  ai: 'AI / Agentic System',
  backend: 'Backend Architecture',
  fullstack: 'Full-Stack Application',
}

export default function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const reducedMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 240, damping: 24 })
  const smoothY = useSpring(y, { stiffness: 240, damping: 24 })
  const rotateX = useTransform(smoothY, [-140, 140], [5, -5])
  const rotateY = useTransform(smoothX, [-140, 140], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const CategoryIcon =
    project.category === 'ai' ? Cpu : project.category === 'backend' ? Layers : Globe

  const extraTechCount = Math.max(0, project.tech.length - 5)
  const extraFeatureCount = Math.max(0, project.features.length - 2)

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={reducedMotion ? undefined : { y: -6 }}
        className="relative rounded-2xl p-5 bg-surface-2/70 backdrop-blur-md border border-white/[0.08] hover:border-blue-400/35 hover:shadow-glow transition-shadow duration-300 h-full flex flex-col shadow-card"
      >
        <div
          className={cn(
            'relative h-28 rounded-xl mb-4 overflow-hidden border border-white/[0.07] bg-gradient-to-br flex items-center justify-center',
            BANNER_STYLES[project.category]
          )}
          aria-hidden="true"
        >
          <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 320 112" preserveAspectRatio="none">
            <path d="M0 56 H80 L110 28 H210 L240 56 H320" fill="none" stroke="#60a5fa" strokeWidth="1" />
            <path d="M0 84 H60 L95 56 M320 24 H250 L220 56" fill="none" stroke="#22d3ee" strokeWidth="1" />
            <circle cx="80" cy="56" r="3" fill="#60a5fa" />
            <circle cx="210" cy="28" r="3" fill="#a78bfa" />
            <circle cx="240" cy="56" r="3" fill="#22d3ee" />
          </svg>
          <div className="relative h-14 w-14 rounded-2xl bg-surface/80 border border-blue-400/25 backdrop-blur-sm flex items-center justify-center text-blue-200 shadow-glow">
            <CategoryIcon size={26} />
          </div>
          <span className="absolute top-2.5 left-2.5 text-[10px] font-mono tracking-wide text-slate-300 bg-surface/70 px-2 py-0.5 rounded-md border border-white/10">
            {BANNER_LABELS[project.category]}
          </span>
          {project.featured && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-gradient-to-r from-blue-500/30 to-cyan-500/25 text-cyan-100 border border-cyan-400/35 backdrop-blur-sm">
              <Sparkles size={10} /> Featured
            </span>
          )}
        </div>

        <h3 className="text-white font-semibold text-lg leading-snug mb-2.5 line-clamp-2 min-h-[3.4rem]">
          {project.name}
        </h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-3 leading-relaxed">{project.description}</p>

        <ul className="space-y-2 mb-4">
          {project.features.slice(0, 2).map((f, i) => (
            <li key={i} className="text-slate-400 text-xs leading-relaxed flex gap-2">
              <span className="text-cyan-400 shrink-0">▸</span>
              <span className="line-clamp-2">{f}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className={cn('px-2 py-0.5 text-xs rounded-full border', PROJECT_CATEGORY_COLORS[project.category])}
            >
              {t}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="px-2 py-0.5 text-xs rounded-full border border-white/10 bg-white/5 text-slate-300">
              +{extraTechCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 mt-auto pt-3 border-t border-white/[0.06] flex-wrap">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors text-xs font-medium focus-ring rounded px-1 py-0.5"
          >
            <Github size={15} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors text-xs font-medium focus-ring rounded px-1 py-0.5"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-blue-300 hover:text-cyan-200 transition-colors focus-ring rounded px-1.5 py-0.5"
          >
            Details
            {extraFeatureCount > 0 ? ` (+${extraFeatureCount})` : ''}
            <ArrowUpRight size={13} />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
