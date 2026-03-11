import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { steps } from '../../data/content'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="How It Works"
          title="Launch AI workflows in three seamless steps"
          description="From secure data ingestion to instant decisioning, NeuraNova guides your team through every stage."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="glass h-full rounded-3xl border border-white/10 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-200">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs uppercase tracking-[0.3em] text-white/40">Step {index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{step.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
