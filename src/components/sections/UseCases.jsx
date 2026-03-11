import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useCases } from '../../data/content'

export default function UseCases() {
  return (
    <section id="use-cases" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Use Cases"
          title="Built for every AI-first industry"
          description="Deploy AI copilots, predictive analytics, and intelligent automation across the entire enterprise stack."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="glass h-full rounded-3xl border border-white/10 p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
