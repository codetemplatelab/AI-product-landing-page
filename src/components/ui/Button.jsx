import { cn } from '../../lib/utils'

const variants = {
  primary:
    'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.45)] hover:shadow-[0_0_45px_rgba(129,140,248,0.55)]',
  secondary:
    'bg-white/5 text-white border border-white/10 hover:border-white/25 hover:bg-white/10',
  ghost: 'bg-transparent text-white/70 hover:text-white hover:bg-white/5',
  outline:
    'border border-cyan-400/40 text-cyan-200 hover:border-cyan-300/80 hover:bg-cyan-500/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  as: Component = 'a',
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
