'use client'
import { useEffect, useRef, useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Github, Linkedin, Phone, Loader2, Copy, Check } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import GlowButton from '@/components/ui/GlowButton'
import { CONTACT, CONTACT_FORM, CONTACT_VALIDATION, SITE } from '@/constants'
import { cn } from '@/lib/utils'

const contactIcons: Record<string, React.ReactNode> = {
  Mail: <Mail size={18} />,
  Phone: <Phone size={18} />,
  Github: <Github size={18} />,
  Linkedin: <Linkedin size={18} />,
}

const AUTO_COMPLETE: Record<string, string> = {
  name: 'name',
  email: 'email',
  subject: 'off',
}

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const validate = () => {
    const newErrors: Record<string, string> = {}
    const labels = CONTACT_VALIDATION.fieldLabels
    if (!formData.name.trim()) newErrors.name = CONTACT_VALIDATION.required(labels.name)
    if (!formData.email.trim()) newErrors.email = CONTACT_VALIDATION.required(labels.email)
    else if (!CONTACT_VALIDATION.emailRegex.test(formData.email)) newErrors.email = CONTACT_VALIDATION.invalidEmail
    if (!formData.subject.trim()) newErrors.subject = CONTACT_VALIDATION.required(labels.subject)
    if (!formData.message.trim()) newErrors.message = CONTACT_VALIDATION.required(labels.message)
    return newErrors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('Failed to send')
      setSubmitted(true)
    } catch {
      setErrors({ form: 'Something went wrong. Please try again later.' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Get In Touch" subtitle={CONTACT.subtitle} />

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <ScrollReveal direction="left">
            <div className="space-y-5">
              <p className="text-slate-400 leading-relaxed">{CONTACT.intro}</p>
              <div className="space-y-3">
                {CONTACT.links.map((link) => {
                  const isExternal = link.href.startsWith('http')
                  return (
                    <div key={link.label} className="flex items-stretch gap-2">
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="flex-1 flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface-2/70 backdrop-blur-md border border-white/[0.08] hover:border-blue-400/35 hover:shadow-glow transition-all group focus-ring"
                      >
                        <div className="h-10 w-10 rounded-xl bg-blue-500/12 border border-blue-400/20 text-blue-300 flex items-center justify-center group-hover:text-cyan-300 transition-colors">
                          {contactIcons[link.icon]}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">{link.label}</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors truncate">
                            {link.value}
                          </p>
                        </div>
                      </a>
                      {link.icon === 'Mail' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={copied ? 'Email copied' : 'Copy email address'}
                          title={copied ? 'Copied!' : 'Copy email'}
                          className="px-3.5 rounded-2xl bg-surface-2/70 border border-white/[0.08] text-slate-300 hover:text-cyan-300 hover:border-cyan-400/35 transition-colors focus-ring flex items-center justify-center"
                        >
                          {copied ? <Check size={16} className="text-cyan-400" /> : <Copy size={16} />}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl p-8 bg-surface-2/80 border border-blue-400/30 text-center shadow-glow"
              >
                <div className="mx-auto h-14 w-14 rounded-full bg-blue-500/15 border border-blue-400/30 text-cyan-300 text-2xl flex items-center justify-center mb-4">
                  {CONTACT_FORM.success.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{CONTACT_FORM.success.title}</h3>
                <p className="text-slate-400 text-sm">{CONTACT_FORM.success.description}</p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl p-5 sm:p-6 bg-surface-2/70 backdrop-blur-md border border-white/[0.08] shadow-card"
                noValidate
              >
                {CONTACT_FORM.fields.map(({ field, label, type }) => (
                  <div key={field}>
                    <label htmlFor={`contact-${field}`} className="block text-xs font-medium text-slate-300 mb-1.5">
                      {label}
                    </label>
                    <input
                      id={`contact-${field}`}
                      name={field}
                      type={type}
                      autoComplete={AUTO_COMPLETE[field]}
                      placeholder={label}
                      value={formData[field]}
                      onChange={(e) => handleChange(field, e.target.value)}
                      aria-invalid={!!errors[field]}
                      aria-describedby={errors[field] ? `error-${field}` : undefined}
                      className={cn(
                        'w-full px-4 py-3 rounded-xl bg-surface/80 border text-white text-sm placeholder-slate-500 outline-none transition-all',
                        errors[field]
                          ? 'border-red-400/60 focus:border-red-400 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                          : 'border-white/10 hover:border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 focus:shadow-[0_0_20px_rgba(59,130,246,0.12)]'
                      )}
                    />
                    {errors[field] && (
                      <p id={`error-${field}`} role="alert" className="text-red-400 text-xs mt-1.5">
                        {errors[field]}
                      </p>
                    )}
                  </div>
                ))}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                    {CONTACT_FORM.textarea.label}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder={CONTACT_FORM.textarea.placeholder}
                    rows={CONTACT_FORM.textarea.rows}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={cn(
                      'w-full px-4 py-3 rounded-xl bg-surface/80 border text-white text-sm placeholder-slate-500 outline-none resize-none transition-all',
                      errors.message
                        ? 'border-red-400/60 focus:border-red-400 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                        : 'border-white/10 hover:border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 focus:shadow-[0_0_20px_rgba(59,130,246,0.12)]'
                    )}
                  />
                  {errors.message && (
                    <p id="error-message" role="alert" className="text-red-400 text-xs mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>
                {errors.form && (
                  <p role="alert" className="text-red-400 text-xs text-center">
                    {errors.form}
                  </p>
                )}
                <GlowButton type="submit" disabled={submitting} className="w-full">
                  {submitting ? (
                    <><Loader2 size={16} className="animate-spin" /> {CONTACT_FORM.submit.sending}</>
                  ) : (
                    <>{CONTACT_FORM.submit.label} <Send size={16} /></>
                  )}
                </GlowButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
