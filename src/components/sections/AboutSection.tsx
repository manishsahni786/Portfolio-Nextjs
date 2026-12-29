'use client'
import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { Code2, Database, Boxes, Cpu } from 'lucide-react'
import { ABOUT } from '@/constants'

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={20} />,
  Database: <Database size={20} />,
  Boxes: <Boxes size={20} />,
  Cpu: <Cpu size={20} />,
}

const HIGHLIGHT_TERMS = [
  'MERN Stack', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'PostgreSQL',
  'MCP', 'JWT', 'Microsoft SSO', 'RBAC', 'Redis', 'Docker', 'Nginx', 'CI/CD', 'AWS',
  'Generative AI', 'LLMs', 'prompt engineering',
]

const highlight = (text: string) => {
  const regex = new RegExp(`(${HIGHLIGHT_TERMS.join('|')})`, 'g')
  return text.split(regex).map((part, i) =>
    HIGHLIGHT_TERMS.includes(part) ? (
      <span key={i} className="text-blue-100 font-medium">
        {part}
      </span>
    ) : (
      part
    )
  )
}

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="About Me" subtitle={ABOUT.subtitle} />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="relative max-w-[380px] mx-auto lg:mx-0">
              <div
                className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-violet-600/12 to-cyan-500/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl border border-blue-400/25 bg-gradient-to-br from-blue-500/10 via-surface-2 to-violet-500/10 p-3 shadow-[0_20px_60px_rgba(2,6,23,0.5)] backdrop-blur-md">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-surface">
                  <Image
                    src="/manish-profile.webp"
                    alt="Manish Sahni — Full Stack / AI Application Developer"
                    width={1024}
                    height={1024}
                    sizes="(max-width: 1024px) 85vw, 360px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-surface/85 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm">Manish Sahni</p>
                    <p className="text-xs text-blue-300/90 truncate">Full Stack / AI Application Developer</p>
                  </div>
                  <div className="h-9 w-9 shrink-0 rounded-xl bg-blue-500/15 border border-blue-400/25 text-cyan-300 flex items-center justify-center">
                    <Code2 size={17} />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 space-y-7">
            <ScrollReveal direction="right">
              <div className="space-y-4 text-slate-400 leading-relaxed text-[15px] sm:text-base">
                {ABOUT.paragraphs.map((paragraph, i) => (
                  <p key={i}>{highlight(paragraph)}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.12}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT.focusCards.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl p-4 bg-surface-2/70 border border-white/[0.08] backdrop-blur-md hover:border-blue-400/30 hover:shadow-glow transition-all duration-300"
                  >
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/15 border border-blue-400/25 text-blue-300 flex items-center justify-center mb-3">
                      {iconMap[item.icon]}
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
