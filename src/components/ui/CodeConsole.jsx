import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { GitBranch } from 'lucide-react'

/**
 * Two short, illustrative snippets — one per stack — rendered as tokens so the
 * console can cross-fade between them without any syntax-highlighting library.
 */
const snippets = {
  java: {
    file: 'Developer.java',
    runtime: 'Java · Spring Boot',
    code: [
      [['// developer.java', 'comment']],
      [['public class ', 'kw'], ['Developer', 'type'], [' {', 'punct']],
      [['  String', 'kw'], [' name', 'var'], [' = ', 'punct'], ['"Bhuvanesh M"', 'str'], [';', 'punct']],
      [['  String', 'kw'], ['[]', 'punct'], [' stack', 'var'], [' = {', 'punct']],
      [['    "Java"', 'str'], [', ', 'punct'], ['"Spring Boot"', 'str'], [',', 'punct']],
      [['    "Hibernate"', 'str'], [', ', 'punct'], ['"PostgreSQL"', 'str']],
      [['  };', 'punct']],
      [],
      [['  String', 'kw'], [' focus', 'var'], ['() {', 'punct']],
      [['    return ', 'kw'], ['"clean REST APIs"', 'str'], [';', 'punct']],
      [['  }', 'punct']],
      [['}', 'punct']],
    ],
  },
  csharp: {
    file: 'Developer.cs',
    runtime: 'C# · ASP.NET Core',
    code: [
      [['// developer.cs', 'comment']],
      [['public class ', 'kw'], ['Developer', 'type'], [' {', 'punct']],
      [['  string', 'kw'], [' Name', 'var'], [' = ', 'punct'], ['"Bhuvanesh M"', 'str'], [';', 'punct']],
      [['  string', 'kw'], ['[]', 'punct'], [' Stack', 'var'], [' = {', 'punct']],
      [['    "C#"', 'str'], [', ', 'punct'], ['"ASP.NET Core"', 'str'], [',', 'punct']],
      [['    "EF Core"', 'str'], [', ', 'punct'], ['"SQL Server"', 'str']],
      [['  };', 'punct']],
      [],
      [['  string', 'kw'], [' Focus', 'var'], ['() {', 'punct']],
      [['    return ', 'kw'], ['"secure .NET APIs"', 'str'], [';', 'punct']],
      [['  }', 'punct']],
      [['}', 'punct']],
    ],
  },
}

const order = ['java', 'csharp']
const CYCLE_MS = 5200

const toneClass = {
  comment: 'text-bone-500',
  kw: 'text-copper-400',
  type: 'font-medium text-bone-50',
  var: 'text-bone-100',
  str: 'text-[#e8c7a6]',
  punct: 'text-bone-400/80',
}

export default function CodeConsole() {
  const [active, setActive] = useState('java')
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)
  const reduceMotion = useReducedMotion()
  const snippet = snippets[active]

  useEffect(() => {
    if (reduceMotion || paused) return undefined
    const id = window.setInterval(() => {
      setActive((current) => (current === 'java' ? 'csharp' : 'java'))
    }, CYCLE_MS)
    return () => window.clearInterval(id)
  }, [reduceMotion, paused, cycle])

  const select = (key) => {
    setActive(key)
    setCycle((value) => value + 1)
  }

  const handleTabKeyDown = (event, key) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      return
    }
    event.preventDefault()
    let next = key
    if (event.key === 'Home') {
      next = order[0]
    } else if (event.key === 'End') {
      next = order[order.length - 1]
    } else if (event.key === 'ArrowRight') {
      next = order[(order.indexOf(key) + 1) % order.length]
    } else {
      next = order[(order.indexOf(key) - 1 + order.length) % order.length]
    }
    select(next)
    document.getElementById(`console-tab-${next}`)?.focus()
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/90 shadow-card backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false)
        }
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-linear-to-r from-transparent via-copper-500/80 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(242,106,33,0.10),transparent_55%)]"
      />

      {/* Title bar */}
      <div className="relative z-10 flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 sm:px-4">
        <div aria-hidden="true" className="mr-1 flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-copper-500/90" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/10" />
        </div>

        <div
          role="tablist"
          aria-label="Code snippet language"
          className="flex items-center gap-0.5"
        >
          {order.map((key) => {
            const selected = key === active
            return (
              <button
                key={key}
                id={`console-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`console-panel-${key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(key)}
                onKeyDown={(event) => handleTabKeyDown(event, key)}
                className={`relative rounded-md px-2.5 py-1.5 font-mono text-[10.5px] font-medium transition-colors duration-300 sm:text-[11px] ${
                  selected
                    ? 'text-copper-200'
                    : 'text-bone-400 hover:text-bone-200'
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="console-tab-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md border border-copper-500/25 bg-copper-500/12"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{snippets[key].file}</span>
              </button>
            )
          })}
        </div>

        <span
          aria-hidden="true"
          className="ml-auto hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-bone-500 sm:inline"
        >
          dual-stack
        </span>
      </div>

      {/* Code panel */}
      <div className="relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            id={`console-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`console-tab-${active}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-x-auto px-3.5 py-4 font-mono text-[11px] leading-[1.8] sm:px-4 sm:text-xs lg:text-[12.5px]"
          >
            {snippet.code.map((tokens, index) => (
              <div key={index} className="flex whitespace-pre">
                <span
                  aria-hidden="true"
                  className="w-7 shrink-0 select-none pr-3 text-right text-bone-500/60"
                >
                  {index + 1}
                </span>
                <code className="font-mono">
                  {tokens.length === 0
                    ? ' '
                    : tokens.map(([text, tone], tokenIndex) => (
                        <span key={tokenIndex} className={toneClass[tone]}>
                          {text}
                        </span>
                      ))}
                </code>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Status bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-bone-400 sm:px-4">
        <span className="inline-flex items-center gap-1.5">
          <GitBranch aria-hidden="true" className="size-3 text-copper-400" />
          main
        </span>
        <span className="truncate">{snippet.runtime}</span>
      </div>
    </div>
  )
}
