'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { education } from '@/data/education'
import { EDUCATION } from '@/constants'

export default function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Education" subtitle={EDUCATION.subtitle} />

        <div className="relative pl-12 sm:pl-16 space-y-6">
          <div
            className="absolute left-[23px] sm:left-[31px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-400 to-cyan-400/30"
            aria-hidden="true"
          />

          {education.map((edu, i) => (
            <ScrollReveal key={`${edu.degree}-${i}`} delay={i * 0.12} className="relative">
              <span
                className="absolute -left-10 sm:-left-12 top-6 h-8 w-8 flex items-center justify-center rounded-full bg-surface-2 border border-blue-400/40 text-blue-300 shadow-glow z-10"
                aria-hidden="true"
              >
                <GraduationCap size={16} />
              </span>

              <motion.div
                className="rounded-2xl p-5 sm:p-6 bg-surface-2/70 backdrop-blur-md border border-white/[0.08] hover:border-blue-400/30 transition-colors shadow-card"
                whileHover={{ y: -3, boxShadow: '0 0 32px rgba(59,130,246,0.14)' }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-white font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-blue-300 font-medium text-sm mt-0.5">{edu.institution}</p>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1.5">
                      {[edu.location, edu.year].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  {edu.score && (
                    <span className="px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-200 border border-cyan-400/25 text-xs font-semibold">
                      {edu.score}
                    </span>
                  )}
                </div>

                {edu.coursework.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/[0.06]">
                    <div className="flex items-center gap-2 text-slate-300 text-xs font-medium uppercase tracking-wider mb-2.5">
                      <BookOpen size={13} className="text-blue-300" />
                      {EDUCATION.courseworkLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 text-xs rounded-full bg-blue-500/10 text-blue-100/90 border border-blue-400/20"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
