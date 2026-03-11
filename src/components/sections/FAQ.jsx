import { ChevronDown } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { faqs } from '../../data/content'

export default function FAQ() {
  return (
    <section id="faq" className="py-20">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="FAQ"
          title="Your questions, answered"
          description="Everything you need to evaluate, deploy, and scale AI workflows with confidence."
        />
        <div className="grid gap-4">
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.05}>
              <details className="group rounded-3xl border border-white/10 bg-white/5 p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-white">
                  {item.question}
                  <ChevronDown className="transition-transform duration-300 group-open:rotate-180" size={18} />
                </summary>
                <p className="mt-3 text-sm text-white/65">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
