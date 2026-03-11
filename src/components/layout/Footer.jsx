import Container from './Container'
import { footerLinks, socialLinks } from '../../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <Container className="flex flex-col gap-8 py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">NeuraNova AI</h3>
            <p className="mt-2 max-w-md text-sm text-white/60">
              A premium AI landing page template designed for modern SaaS teams building the future of
              automation.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-white/70 hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/50">© 2026 NeuraNova. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  aria-label={link.label}
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </Container>
    </footer>
  )
}
