function TickerRow({ items, hidden = false }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((name) => (
        <li
          key={name}
          className="flex items-center font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-bone-400"
        >
          <span
            aria-hidden="true"
            className="mx-6 size-1 shrink-0 rounded-full bg-copper-500/80"
          />
          <span className="whitespace-nowrap">{name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function StackTicker({ items }) {
  return (
    <div className="edge-fade-x relative z-10 overflow-hidden border-t border-white/[0.06] bg-ink-950/70">
      <div className="flex w-max animate-marquee py-4 hover:[animation-play-state:paused]">
        <TickerRow items={items} />
        <TickerRow items={items} hidden />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-copper-500/35 to-transparent"
      />
    </div>
  )
}
