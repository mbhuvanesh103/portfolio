import { Download } from 'lucide-react'

export default function ResumeLink({ resume, className = '', onClick }) {
  const { stack, label, meta, href, download } = resume

  return (
    <a
      href={href}
      download={download}
      onClick={onClick}
      className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 transition-[border-color,background-color] duration-300 hover:border-copper-500/40 hover:bg-copper-500/[0.07] ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-10 w-11 shrink-0 place-items-center rounded-lg border border-copper-500/25 bg-copper-500/10 font-mono text-[9.5px] font-semibold tracking-[0.08em] text-copper-300"
      >
        {stack}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[13.5px] font-medium leading-snug text-bone-50">
          {label}
        </span>
        <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.18em] text-bone-400">
          {meta}
        </span>
      </span>
      <Download
        aria-hidden="true"
        className="size-4 shrink-0 text-bone-400 transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-copper-400"
      />
    </a>
  )
}
