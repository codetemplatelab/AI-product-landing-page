import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../layout/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { heroStats, trustBadges } from '../../data/content'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-24 pt-32 lg:pb-32">
      <Container className="relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-cyan-200">
                <Sparkles size={14} />
                AI Product Landing Page
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Supercharge your workflow with <span className="text-gradient">AI-powered automation</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-white/70 sm:text-lg">
                NeuraNova is a futuristic AI platform that connects your data, trains adaptive models, and
                delivers real-time insights. Built for teams that want to move from experimentation to
                production AI in weeks.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-wrap items-center gap-4">
                <Button as="a" href="#pricing" size="lg">
                  Start free trial
                  <ArrowRight size={18} />
                </Button>
                <Button as="a" href="#demo" variant="secondary" size="lg">
                  <Play size={16} />
                  View live demo
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex flex-wrap gap-6">
                  {heroStats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-semibold text-white">{stat.value}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] text-white/40">
                  Trusted by
                  {trustBadges.map((brand) => (
                    <span key={brand} className="rounded-full border border-white/10 px-3 py-1 text-white/60">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/20" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">NeuralOps</p>
                    <p className="text-xl font-semibold">AI Command Center</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                    Live
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Insights</p>
                    <p className="mt-3 text-2xl font-semibold">98.2%</p>
                    <p className="text-xs text-white/50">Model confidence</p>
                    <div className="mt-4 h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Automation</p>
                    <p className="mt-3 text-2xl font-semibold">3.4k</p>
                    <p className="text-xs text-white/50">Tasks orchestrated</p>
                    <div className="mt-4 grid grid-cols-6 gap-1">
                      {Array.from({ length: 12 }).map((_, index) => (
                        <span
                          key={index}
                          className="h-6 rounded-lg bg-gradient-to-b from-blue-500/40 to-purple-500/10"
                          style={{ opacity: 0.4 + (index % 6) * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/40">
                    <span>Live pipeline</span>
                    <span>12 agents</span>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {['Signal ingestion', 'Model routing', 'Decision engine'].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-white/70">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                        {item}
                        <span className="ml-auto text-xs text-white/40">Active</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 top-10 hidden animate-float rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-xs text-cyan-100 shadow-[0_0_25px_rgba(56,189,248,0.45)] lg:block">
              24/7 AI Observability
            </div>
            <div className="absolute -left-10 bottom-12 hidden animate-float rounded-2xl border border-purple-400/30 bg-purple-500/10 px-4 py-3 text-xs text-purple-100 shadow-[0_0_25px_rgba(129,140,248,0.45)] lg:block">
              12x faster insights
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
