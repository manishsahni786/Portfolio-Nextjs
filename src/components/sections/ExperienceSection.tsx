'use client'

import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { usePrefersReducedMotion as useReducedMotion } from '@/hooks/useUniverseControls'
import SectionHeading from '@/components/ui/SectionHeading'
import ExperienceCard from '@/components/ui/ExperienceCard'
import { experiences } from '@/data/experience'
import { EXPERIENCE } from '@/constants'

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  })

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Experience" subtitle={EXPERIENCE.subtitle} />

        <div ref={timelineRef} className="relative pl-8 sm:pl-12 space-y-8">
          <div className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-0.5 bg-blue-400/15" aria-hidden="true" />
          {!reducedMotion && (
            <motion.div
              className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-400 to-cyan-400 origin-top shadow-[0_0_12px_rgba(59,130,246,0.6)]"
              style={{ scaleY: scrollYProgress }}
              aria-hidden="true"
            />
          )}
          {reducedMotion && (
            <div
              className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-400 to-cyan-400/40"
              aria-hidden="true"
            />
          )}

          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
