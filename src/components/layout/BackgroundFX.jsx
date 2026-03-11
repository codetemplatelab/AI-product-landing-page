export default function BackgroundFX() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animate-glow" />
      <div className="absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-600/20 blur-[140px] animate-glow" />
      <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-blue-500/20 blur-[140px] animate-glow" />
      <div className="absolute inset-0 bg-grid-mask opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950" />
    </div>
  )
}
