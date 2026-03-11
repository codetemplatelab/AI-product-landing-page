import { Play } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { demoCards } from '../../data/content'

export default function Demo() {
  return (
    <section id="demo" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Product Demo"
          title="Preview the AI command center"
          description="Showcase dashboards, analytics, and workflows with cinematic placeholders ready for real screenshots."
        />
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/20" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">AI Dashboard</p>
                    <h3 className="text-2xl font-semibold">Insight Pulse</h3>
                  </div>
                  <Button as="button" type="button" size="sm" variant="secondary">
                    <Play size={14} />
                    Play Demo
                  </Button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Active agents</p>
                    <p className="mt-3 text-3xl font-semibold">42</p>
                    <p className="text-xs text-white/50">Across 9 workflows</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Prediction lift</p>
                    <p className="mt-3 text-3xl font-semibold">+27%</p>
                    <p className="text-xs text-white/50">QoQ accuracy</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Workflow visualization</p>
                  <div className="mt-4 grid gap-3">
                    {['Ingestion', 'Vectorization', 'Inference', 'Decisioning'].map((step, index) => (
                      <div key={step} className="flex items-center gap-3 text-sm text-white/70">
                        <span
                          className="h-2 w-2 rounded-full bg-cyan-400"
                          style={{ opacity: 0.4 + index * 0.15 }}
                        />
                        {step}
                        <span className="ml-auto text-xs text-white/40">{(index + 1) * 12}ms</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-6">
            {demoCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="glass rounded-3xl border border-white/10 p-6">
                  <h4 className="text-lg font-semibold">{card.title}</h4>
                  <p className="mt-2 text-sm text-white/65">{card.description}</p>
                  {card.image ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      loading="lazy"
                      decoding="async"
                      className="mt-4 h-32 w-full rounded-2xl border border-white/10 object-cover"
                    />
                  ) : (
                    <div className="mt-4 h-32 rounded-2xl border border-dashed border-white/15 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
