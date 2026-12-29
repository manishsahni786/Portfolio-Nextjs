'use client'

import Image from 'next/image'
import TypingEffect from '@/components/ui/TypingEffect'
import GlowButton from '@/components/ui/GlowButton'
import ScrollReveal from '@/components/ui/ScrollReveal'
import HeroVisual from '@/components/hero/HeroVisual'
import { ArrowDown, FileDown, Mail, Github, Linkedin } from 'lucide-react'
import { HERO, SITE, CONTACT } from '@/constants'

export default function HeroSection() {
  const [firstName, ...rest] = HERO.name.split(' ')
  const lastName = rest.join(' ')
  const socialLinks = CONTACT.links.filter(
    (l) => l.icon === 'Github' || l.icon === 'Linkedin' || l.icon === 'Mail'
  )

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-6 text-center lg:text-left space-y-5 sm:space-y-6">
            <ScrollReveal>
              <div className="inline-flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-surface-2/60 p-2.5 pr-5 backdrop-blur-md shadow-card">
                <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 p-[2px] shadow-glow">
                  <div className="h-full w-full overflow-hidden rounded-[14px] bg-surface-2">
                    <Image
                      src="/manish-avatar.webp"
                      alt="Manish Sahni"
                      width={256}
                      height={256}
                      priority
                      sizes="(max-width: 640px) 64px, 80px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-cyan-400 font-mono text-xs sm:text-sm mb-1">{HERO.greeting}</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-200">Full Stack / AI Application Developer</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">MERN · TypeScript · LLM & MCP Agents</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.05]">
                {firstName}{lastName ? ' ' : ''}
                {lastName && <span className="text-gradient">{lastName}</span>}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
              <div className="text-lg sm:text-2xl xl:text-3xl font-medium text-slate-300 min-h-[2.5rem] flex items-center justify-center lg:justify-start">
                <TypingEffect words={[...HERO.typingWords]} />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.24}>
              <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {HERO.tagline}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.32}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
                <GlowButton
                  className="w-full sm:w-auto"
                  onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {HERO.buttons.projects.label} <ArrowDown size={16} />
                </GlowButton>
                <GlowButton
                  variant="outline"
                  href={SITE.resume.file}
                  download={SITE.resume.filename}
                  className="w-[calc(50%-0.44rem)] sm:w-auto px-4 sm:px-6 text-xs sm:text-sm"
                >
                  {HERO.buttons.resume.label} <FileDown size={16} className="shrink-0" />
                </GlowButton>
                <GlowButton
                  variant="outline"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-[calc(50%-0.44rem)] sm:w-auto px-4 sm:px-6 text-xs sm:text-sm"
                >
                  {HERO.buttons.contact.label} <Mail size={16} className="shrink-0" />
                </GlowButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.38}>
              <div className="flex items-center justify-center lg:justify-start gap-5 pt-1 text-slate-400 text-sm">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors focus-ring rounded-md px-1 py-0.5"
                  >
                    {link.icon === 'Github' && <Github size={15} />}
                    {link.icon === 'Linkedin' && <Linkedin size={15} />}
                    {link.icon === 'Mail' && <Mail size={15} />}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal delay={0.15} direction="right" className="w-full">
              <HeroVisual />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
