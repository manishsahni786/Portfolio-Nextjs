'use client'

import SectionHeading from '@/components/ui/SectionHeading'
import SkillsUniverseSection from '@/components/skills-universe/SkillsUniverseSection'
import { SKILLS } from '@/constants'

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Skills & Technologies" subtitle={SKILLS.subtitle} />
        <SkillsUniverseSection />
      </div>
    </section>
  )
}
