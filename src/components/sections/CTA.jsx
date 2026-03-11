import { ArrowRight, Mail } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

export default function CTA() {
  return (
    <section id="cta" className="py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-slate-950/70 to-purple-600/20 p-10 text-center animate-gradient">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60" />
            <div className="relative space-y-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
                <Mail size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Start building smarter with AI today.
                </h2>
                <p className="mt-3 text-sm text-white/70 sm:text-base">
                  Launch your AI product in days with a template crafted for conversion, speed, and trust.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Button as="a" href="#" size="lg">
                  Get the template
                  <ArrowRight size={18} />
                </Button>
                <Button as="a" href="#" variant="secondary" size="lg">
                  Talk to an expert
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
