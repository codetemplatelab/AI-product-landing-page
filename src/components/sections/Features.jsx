import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { features, highlights } from '../../data/content'

export default function Features() {
  return (
    <section id="features" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Product Features"
          title="Engineered for AI-native product velocity"
          description="Ship new AI experiences faster with composable building blocks, guided monitoring, and lightning-fast inference."
        />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.title} delay={index * 0.05}>
                  <div className="glass h-full rounded-3xl border border-white/10 p-6 transition duration-300 hover:border-purple-400/40">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.35)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-3 text-sm text-white/65">{feature.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <div className="space-y-6">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <div className="glass rounded-3xl border border-white/10 p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-200">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold">{item.title}</h4>
                        <p className="text-sm text-white/60">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
            <Reveal delay={0.3}>
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-950/60 to-purple-600/20 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Performance</p>
                <p className="mt-4 text-3xl font-semibold">120ms</p>
                <p className="text-sm text-white/60">Average AI response latency at scale.</p>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[70%] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
