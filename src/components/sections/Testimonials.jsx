import { Quote } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { testimonials } from '../../data/content'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by AI-first product teams"
          description="Customers trust NeuraNova to orchestrate mission-critical AI workflows and unlock new revenue streams."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.05}>
              <div className="glass relative h-full rounded-3xl border border-white/10 p-6">
                <Quote size={20} className="text-cyan-300" />
                <p className="mt-4 text-sm text-white/70">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/40 to-purple-500/40 text-sm font-semibold text-white">
                    {item.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-white/50">{item.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
