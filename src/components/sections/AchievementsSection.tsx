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

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Achievements & Activities" subtitle={ACHIEVEMENTS.subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <motion.div
                className="rounded-xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-all h-full flex flex-col"
                whileHover={{ y: -5 }}
              >
                <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                  {iconMap[item.icon]}
                </div>
                <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-primary text-sm font-medium mb-3">{item.organization}</p>
                <p className="text-zinc-400 text-sm leading-relaxed flex-1">{item.description}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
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
