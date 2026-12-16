import Reveal from './Reveal'

export default function SectionHeader({
  index,
  label,
  title,
  description,
  className = '',
}) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-bone-400">
        <span aria-hidden="true" className="text-copper-500">
          //
        </span>
        <span className="text-copper-500">{index}</span>
        <span aria-hidden="true" className="h-px w-7 bg-copper-500/50" />
        <span>{label}</span>
      </p>
      <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-bone-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-bone-300 sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
