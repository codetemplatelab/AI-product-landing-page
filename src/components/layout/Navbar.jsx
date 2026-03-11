import { useState } from 'react'
import { Bot, Menu, X } from 'lucide-react'
import Container from './Container'
import Button from '../ui/Button'
import { navLinks } from '../../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <a href="#hero" className="flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.35)]">
            <Bot size={20} />
          </span>
          <span className="text-lg font-semibold tracking-wide">NeuraNova</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-white/70 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button as="a" href="#demo" variant="ghost" size="sm">
            Watch Demo
          </Button>
          <Button as="a" href="#pricing" size="sm">
            Get Started
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-white/10 bg-slate-950/95 md:hidden">
          <Container className="flex flex-col gap-4 py-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3">
              <Button as="a" href="#demo" variant="secondary" size="sm">
                Watch Demo
              </Button>
              <Button as="a" href="#pricing" size="sm">
                Get Started
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
