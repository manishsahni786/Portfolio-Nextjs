'use client'

import ScrollReveal from './ScrollReveal'

interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className="mb-12 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white mb-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/60" />
          <span className="h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 shadow-[0_0_16px_rgba(59,130,246,0.5)]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-cyan-400/60" />
        </div>
      </div>
    </ScrollReveal>
  )
}
