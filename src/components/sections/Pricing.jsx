import { Check } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { pricingPlans } from '../../data/content'

export default function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans that scale with your AI roadmap"
          description="Start with a pilot, expand to advanced orchestration, and unlock enterprise-grade control."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.05}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border px-6 py-8 backdrop-blur transition duration-300 ${
                  plan.highlighted
                    ? 'border-cyan-400/60 bg-gradient-to-br from-cyan-500/20 via-slate-950/80 to-purple-600/20 shadow-[0_0_35px_rgba(56,189,248,0.3)]'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                {plan.highlighted ? (
                  <span className="absolute right-6 top-6 rounded-full bg-cyan-500/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
                    Recommended
                  </span>
                ) : null}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm text-white/60">{plan.description}</p>
                <p className="mt-6 text-3xl font-semibold">
                  {plan.price}
                  {plan.price !== 'Custom' ? <span className="text-sm text-white/50">/mo</span> : null}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/70">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-200">
                        <Check size={12} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    as="a"
                    href="#cta"
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
