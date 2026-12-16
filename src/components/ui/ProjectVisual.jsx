import { Check } from 'lucide-react'

function VisualBackdrop({ glowClass }) {
  return (
    <>
      <div className="blueprint-grid absolute inset-0 opacity-80" />
      <div className={`absolute rounded-full blur-2xl ${glowClass}`} />
      <div className="noise-layer absolute inset-0 opacity-[0.05] mix-blend-soft-light" />
    </>
  )
}

/* 01 — Employee Management System: Clean Architecture request flow */
function ArchitectureVisual() {
  const node = 'fill-ink-900'
  const title = { fontSize: 10.5, fontWeight: 600, fill: '#f7f2eb' }
  const sub = { fontSize: 8, fill: '#b8b1a5' }

  return (
    <div className="relative h-full w-full">
      <VisualBackdrop glowClass="-right-20 -top-24 size-64 bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.22),transparent_65%)]" />
      <svg
        viewBox="0 0 400 234"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full font-mono"
        role="presentation"
        focusable="false"
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path
              d="M 1 1.5 L 8 5 L 1 8.5"
              fill="none"
              stroke="#f26a21"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* API → Application → Domain */}
        <rect
          x="14"
          y="66"
          width="92"
          height="50"
          rx="9"
          fill="rgba(242,106,33,0.10)"
          stroke="rgba(242,106,33,0.55)"
        />
        <text x="26" y="87" fontSize="11" fontWeight="600" fill="#f7f2eb">
          API
        </text>
        <text x="26" y="101" fontSize="8" fill="#d6cfc3">
          ASP.NET Core
        </text>

        <rect
          x="144"
          y="66"
          width="124"
          height="50"
          rx="9"
          stroke="rgba(255,255,255,0.10)"
          className={node}
        />
        <text x="156" y="87" {...title}>
          Application
        </text>
        <text x="156" y="101" {...sub}>
          CQRS · MediatR
        </text>

        <rect
          x="302"
          y="66"
          width="84"
          height="50"
          rx="9"
          stroke="rgba(255,255,255,0.10)"
          className={node}
        />
        <text x="314" y="87" {...title}>
          Domain
        </text>
        <text x="314" y="101" {...sub}>
          Entities
        </text>

        <line
          x1="106"
          y1="91"
          x2="139"
          y2="91"
          stroke="#f26a21"
          strokeWidth="1.4"
          strokeOpacity="0.8"
          markerEnd="url(#flow-arrow)"
        />
        <line
          x1="268"
          y1="91"
          x2="297"
          y2="91"
          stroke="#f26a21"
          strokeWidth="1.4"
          strokeOpacity="0.8"
          markerEnd="url(#flow-arrow)"
        />

        {/* Infrastructure → SQL Server */}
        <rect
          x="144"
          y="156"
          width="124"
          height="50"
          rx="9"
          stroke="rgba(255,255,255,0.10)"
          className={node}
        />
        <text x="156" y="177" {...title}>
          Infrastructure
        </text>
        <text x="156" y="191" {...sub}>
          EF Core
        </text>

        <rect
          x="302"
          y="156"
          width="84"
          height="50"
          rx="9"
          stroke="rgba(255,255,255,0.10)"
          className={node}
        />
        <text x="314" y="177" {...title}>
          SQL Server
        </text>
        <text x="314" y="191" {...sub}>
          Database
        </text>

        <line
          x1="206"
          y1="116"
          x2="206"
          y2="151"
          stroke="#f26a21"
          strokeWidth="1.4"
          strokeOpacity="0.8"
          markerEnd="url(#flow-arrow)"
        />
        <line
          x1="268"
          y1="181"
          x2="297"
          y2="181"
          stroke="#f26a21"
          strokeWidth="1.4"
          strokeOpacity="0.8"
          markerEnd="url(#flow-arrow)"
        />

        <circle cx="14" cy="91" r="2.2" fill="#f26a21" />
        <circle cx="206" cy="156" r="2.2" fill="#f26a21" />
        <circle cx="302" cy="181" r="2.2" fill="#f26a21" />

        <text
          x="200"
          y="222"
          textAnchor="middle"
          fontSize="8.5"
          letterSpacing="1.6"
          fill="#837c71"
        >
          CLEAN ARCHITECTURE · REQUEST FLOW
        </text>
      </svg>
    </div>
  )
}

/* 02 — Personal Portfolio Website: miniature Copper Blueprint hero */
function PortfolioVisual() {
  return (
    <div className="relative h-full w-full">
      <VisualBackdrop glowClass="-left-16 -top-20 size-56 bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.16),transparent_65%)]" />
      <div className="absolute inset-x-0 bottom-3.5 top-11 flex items-end justify-center px-6">
        <div className="w-full max-w-[262px] overflow-hidden rounded-xl border border-white/10 bg-ink-900/95 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.95)]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-1.5">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-copper-500/90" />
              <span className="size-1.5 rounded-full bg-white/15" />
              <span className="size-1.5 rounded-full bg-white/10" />
            </div>
            <span className="mx-auto rounded-full border border-white/[0.06] bg-ink-950/70 px-2.5 py-px font-mono text-[7.5px] tracking-[0.08em] text-bone-400">
              portfolio · home
            </span>
            <span aria-hidden="true" className="w-[26px]" />
          </div>

          <div className="relative overflow-hidden px-4 pb-3.5 pt-3">
            <div className="blueprint-grid absolute inset-0 opacity-80" />
            <div className="absolute -right-8 -top-10 size-28 rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.28),transparent_65%)] blur-xl" />
            <div className="relative">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-bone-400">
                <span className="text-copper-500">//</span> Hello, I&apos;m
              </p>
              <p className="mt-1 font-display text-[16px] font-bold leading-none tracking-[-0.035em] text-bone-50">
                Bhuvanesh M
              </p>
              <p className="mt-1.5 font-display text-[8.5px] font-medium leading-none text-bone-200">
                Java Backend Developer{' '}
                <span className="text-copper-500">|</span> .NET Developer
              </p>
              <div className="mt-2.5 space-y-1">
                <span className="block h-1 w-[92%] rounded-full bg-white/[0.10]" />
                <span className="block h-1 w-[72%] rounded-full bg-white/[0.07]" />
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className="h-5 w-[68px] rounded-md bg-copper-500 shadow-[0_6px_14px_-6px_rgba(242,106,33,0.9)]" />
                <span className="h-5 w-[54px] rounded-md border border-white/[0.12] bg-white/[0.03]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* 03 — Quiz Application: stacked question card */
function QuizVisual() {
  return (
    <div className="relative h-full w-full">
      <VisualBackdrop glowClass="-bottom-24 -right-16 size-60 bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.20),transparent_65%)]" />
      <div className="absolute inset-x-0 bottom-3 top-11 flex items-center justify-center px-6">
        <div className="relative w-full max-w-[252px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-3 -top-1.5 h-full -rotate-1 rounded-xl border border-white/[0.06] bg-ink-900/60"
          />
          <div className="relative rounded-xl border border-white/10 bg-ink-900/95 p-3.5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.95)]">
            <div className="flex items-center justify-between gap-2 font-mono text-[7.5px] uppercase tracking-[0.16em] text-bone-400">
              <span className="inline-flex items-center gap-1.5 text-copper-400">
                <span className="size-1 rounded-full bg-copper-500" />
                Question 03
              </span>
              <span>Java · Spring Boot</span>
            </div>

            <p className="mt-2.5 font-display text-[11.5px] font-medium leading-snug text-bone-50">
              Which HTTP method is used to update an existing resource?
            </p>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5 font-mono text-[8.5px]">
              <span className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5 text-bone-300">
                <span className="text-bone-500">A</span> GET
              </span>
              <span className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5 text-bone-300">
                <span className="text-bone-500">B</span> POST
              </span>
              <span className="flex items-center gap-1.5 rounded-md border border-copper-500/50 bg-copper-500/[0.12] px-2 py-1.5 text-bone-50">
                <span className="text-copper-400">C</span> PUT
                <Check
                  aria-hidden="true"
                  className="ml-auto size-2.5 text-copper-400"
                />
              </span>
              <span className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5 text-bone-300">
                <span className="text-bone-500">D</span> DELETE
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <span className="block h-full w-[30%] rounded-full bg-copper-500" />
              </div>
              <span className="font-mono text-[7.5px] text-bone-500">
                03 / 10
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const visuals = {
  architecture: ArchitectureVisual,
  portfolio: PortfolioVisual,
  quiz: QuizVisual,
}

export default function ProjectVisual({ variant }) {
  const Visual = visuals[variant] ?? ArchitectureVisual
  return <Visual />
}
