'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, X, Sparkles } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { PROJECTS, PROJECT_CATEGORY_COLORS } from '@/constants'
import type { Project } from '@/types'
import { cn } from '@/lib/utils'

const CATEGORY_LABELS: Record<Project['category'], string> = {
  backend: 'Backend',
  ai: 'AI',
  fullstack: 'Full-Stack',
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const filteredProjects = activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  useEffect(() => {
    if (!selectedProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Projects" subtitle={PROJECTS.subtitle} />
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {PROJECTS.filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              aria-pressed={activeFilter === filter.key}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 focus-ring',
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-500 text-white border border-blue-400/30 shadow-glow'
                  : 'bg-surface-2/60 text-slate-300 border border-white/[0.08] hover:border-blue-400/30 hover:text-white'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: i * 0.04 }}
                className="h-full"
              >
                <ProjectCard project={project} index={i} onOpenDetails={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-default"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl max-h-[86vh] overflow-y-auto rounded-3xl border border-blue-400/25 bg-surface-2 p-6 sm:p-8 shadow-glow-lg"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close"
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-ring"
              >
                <X size={18} />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-12 mb-4">
                <span
                  className={cn(
                    'text-xs px-2.5 py-1 rounded-full border font-medium',
                    PROJECT_CATEGORY_COLORS[selectedProject.category]
                  )}
                >
                  {CATEGORY_LABELS[selectedProject.category]}
                </span>
                {selectedProject.featured && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-cyan-200 border border-cyan-400/30">
                    <Sparkles size={11} /> Featured
                  </span>
                )}
              </div>

              <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-white pr-10 leading-snug">
                {selectedProject.name}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-3">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-3">
                  Key Highlights ({selectedProject.features.length})
                </h4>
                <ul className="space-y-3">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className={cn('px-2.5 py-1 text-xs rounded-full border', PROJECT_CATEGORY_COLORS[selectedProject.category])}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-7 pt-5 border-t border-white/[0.08]">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-100 text-sm font-medium hover:bg-blue-500/25 transition-colors focus-ring"
                >
                  <Github size={16} /> GitHub
                </a>
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-100 text-sm font-medium hover:bg-cyan-500/25 transition-colors focus-ring"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
