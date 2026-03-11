import { cn } from '../../lib/utils'

const alignments = {
  left: 'items-start text-left',
  center: 'items-center text-center',
}

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <div className={cn('flex flex-col gap-4', alignments[align])}>
      {eyebrow ? (
        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
          {eyebrow}
        </span>
      ) : null}
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          <span className="text-gradient">{title}</span>
        </h2>
        {description ? (
          <p className="max-w-2xl text-base text-white/70 sm:text-lg">{description}</p>
        ) : null}
      </div>
    </div>
  )
}
