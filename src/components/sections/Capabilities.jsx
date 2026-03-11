import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { capabilities } from '../../data/content'

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="AI Capabilities"
          title="A complete AI stack for modern product teams"
          description="Every capability is built for speed, security, and enterprise scale. Launch AI experiences that delight customers while keeping full control."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="glass group h-full rounded-3xl border border-white/10 p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.35)]">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-white/65">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
