export default function Logo({ onClick, className = '' }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Bhuvanesh M — back to top"
      className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`}
    >
      <span className="relative grid size-9 shrink-0 place-items-center rounded-[10px] border border-white/10 bg-ink-900 font-display text-[15px] font-bold text-bone-50 transition-colors duration-300 group-hover:border-copper-500/45">
        B
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 size-2 rounded-full bg-copper-500 ring-2 ring-ink-950 transition-transform duration-300 group-hover:scale-125"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-bone-50">
          Bhuvanesh M
        </span>
        <span className="mt-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.22em] text-bone-400">
          java · .net
        </span>
      </span>
    </a>
  )
}
