import { FOOTER, CONTACT, LOGO } from '@/constants'

export default function Footer() {
  const links = CONTACT.links.filter((l) => l.icon === 'Github' || l.icon === 'Linkedin' || l.icon === 'Mail')

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-surface/70 backdrop-blur-md py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-slate-400 text-sm">{FOOTER.builtWith}</p>

          <div className="flex items-center gap-3" aria-label="Social links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                title={link.label}
                className="p-2 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-blue-500/10 border border-transparent hover:border-blue-400/20 transition-colors focus-ring"
              >
                {link.icon === 'Github' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.2.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                )}
                {link.icon === 'Linkedin' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z" />
                  </svg>
                )}
                {link.icon === 'Mail' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                    <path d="m3 6 9 7 9-7" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          <p className="text-slate-500 text-sm">
            <span className="text-blue-400/80 font-mono mr-2">{LOGO.prefix}{LOGO.tag}{LOGO.suffix}</span>
            {FOOTER.copyright(new Date().getFullYear())}
          </p>
        </div>
      </div>
    </footer>
  )
}
