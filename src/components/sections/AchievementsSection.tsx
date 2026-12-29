'use client'

import { motion } from 'framer-motion'
import { Award, Code2, Rocket } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { achievements } from '@/data/achievements'
import { ACHIEVEMENTS } from '@/constants'

const iconMap: Record<string, React.ReactNode> = {
  Award: <Award size={22} />,
  Code2: <Code2 size={22} />,
  Rocket: <Rocket size={22} />,
}

const ACCENT_STYLES = [
  'from-blue-500/20 to-blue-600/10 text-blue-300 border-blue-400/25',
  'from-violet-500/20 to-indigo-600/10 text-violet-300 border-violet-400/25',
  'from-cyan-500/20 to-blue-600/10 text-cyan-300 border-cyan-400/25',
]

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Achievements & Activities" subtitle={ACHIEVEMENTS.subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1} className="h-full">
              <motion.div
                className="rounded-2xl p-6 bg-surface-2/70 backdrop-blur-md border border-white/[0.08] hover:border-blue-400/30 transition-colors h-full flex flex-col shadow-card"
                whileHover={{ y: -5, boxShadow: '0 0 32px rgba(59,130,246,0.15)' }}
              >
                <div className={`p-3 rounded-xl bg-gradient-to-br border w-fit mb-4 ${ACCENT_STYLES[i % ACCENT_STYLES.length]}`}>
                  {iconMap[item.icon]}
                </div>
                <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-blue-300 text-sm font-medium mb-3">{item.organization}</p>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{item.description}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-full bg-blue-500/10 text-blue-200 border border-blue-400/20"
                      >
                        {tag}
                      </span>
                    ))}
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
