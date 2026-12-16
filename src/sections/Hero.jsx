import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Braces, Database } from 'lucide-react'
import { GithubIcon } from '../components/ui/BrandIcons'
import Button from '../components/ui/Button'
import CodeConsole from '../components/ui/CodeConsole'
import Container from '../components/ui/Container'
import ResumeLink from '../components/ui/ResumeLink'
import StackTicker from '../components/ui/StackTicker'
import { profile } from '../data/profile'

const EASE = [0.22, 1, 0.36, 1]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

const headlineRise = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -right-40 -top-56 size-[48rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.22),rgba(242,106,33,0.06)_42%,transparent_68%)] blur-2xl" />
      <div className="absolute -bottom-72 -left-48 size-[42rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.09),transparent_65%)] blur-2xl" />
      <div className="blueprint-grid absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-ink-950 via-ink-950/70 to-transparent" />
      <div className="noise-layer absolute inset-0 opacity-[0.05] mix-blend-soft-light" />
      <span className="absolute left-[7%] top-[26%] hidden font-mono text-sm text-copper-500/50 lg:block">
        +
      </span>
      <span className="absolute bottom-[24%] right-[9%] hidden font-mono text-sm text-copper-500/40 lg:block">
        +
      </span>
      <span className="absolute left-[46%] top-[16%] hidden font-mono text-xs text-bone-50/15 xl:block">
        +
      </span>
    </div>
  )
}

function FloatingChip({ icon: Icon, title, subtitle, className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute z-20 hidden animate-float-slow items-center gap-3 rounded-xl border border-white/10 bg-ink-850/90 px-3.5 py-3 shadow-chip backdrop-blur-xl xl:flex ${className}`}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-copper-500/25 bg-copper-500/10 text-copper-400">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <span>
        <span className="block font-display text-[12.5px] font-medium leading-tight text-bone-50">
          {title}
        </span>
        <span className="mt-1 block whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-400">
          {subtitle}
        </span>
      </span>
    </div>
  )
}

export default function Hero() {
  const visualRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 })

  const cardX = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const cardY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])
  const glowX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const glowY = useTransform(smoothY, [-0.5, 0.5], [14, -14])

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = visualRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink-950"
    >
      <HeroBackdrop />

      <Container className="relative z-10 flex flex-1 flex-col justify-center pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-28">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Editorial column */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="relative lg:col-span-7"
          >
            <motion.p
              variants={rise}
              className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-bone-300"
            >
              <span aria-hidden="true" className="text-copper-500">
                //
              </span>
              <span>Hello, I&apos;m</span>
              <span
                aria-hidden="true"
                className="h-px w-7 bg-copper-500/50"
              />
              <span className="text-bone-400">{profile.location}</span>
            </motion.p>

            <motion.h1
              variants={headlineRise}
              className="mt-5 font-display text-[clamp(2.5rem,12.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-bone-50 lg:text-[clamp(3.4rem,6.4vw,5.5rem)]"
            >
              Bhuvanesh M
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-5 font-display text-lg font-medium tracking-[-0.015em] text-bone-50 sm:text-xl lg:text-[1.35rem]"
            >
              <span className="whitespace-nowrap">
                Java Backend Developer{' '}
                <span className="text-copper-500">|</span>
              </span>{' '}
              <span className="whitespace-nowrap text-bone-200">
                .NET Developer
              </span>
            </motion.p>

            <motion.p
              variants={rise}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-bone-300 sm:text-base"
            >
              I build secure REST APIs and maintainable backends with Java,
              Spring Boot, C# and ASP.NET Core — then shape responsive
              interfaces with React. I care about clean architecture,
              thoughtful data models, and code that is easy to live with.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href={`mailto:${profile.email}`} iconRight={ArrowUpRight}>
                Get in touch
              </Button>
              <Button
                href={profile.links.github}
                variant="ghost"
                icon={GithubIcon}
                external
              >
                GitHub
              </Button>
            </motion.div>

            <motion.div variants={rise} className="mt-9 max-w-xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone-400">
                  Resumes
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-white/[0.07]"
                />
              </div>
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {profile.resumes.map((resume) => (
                  <ResumeLink key={resume.id} resume={resume} />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Signature visual column */}
          <div
            ref={visualRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative lg:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
              className="relative mx-auto w-full max-w-[480px]"
            >
              <div className="mb-5 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-bone-400 sm:flex">
                <span className="text-copper-500">Fig. 01</span>
                <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                <span>Dual-stack profile</span>
                <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <div className="relative">
                <motion.div
                  aria-hidden="true"
                  style={{ x: glowX, y: glowY }}
                  className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.20),transparent_65%)] blur-2xl"
                />

                {/* Blueprint registration marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 -top-2.5 z-20 size-4 border-l border-t border-copper-500/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -top-2.5 z-20 size-4 border-r border-t border-copper-500/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 size-4 border-b border-l border-copper-500/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 size-4 border-b border-r border-copper-500/70"
                />

                <motion.div style={{ x: cardX, y: cardY }}>
                  <CodeConsole />
                </motion.div>

                <FloatingChip
                  icon={Braces}
                  title="REST APIs"
                  subtitle="Spring Boot · .NET"
                  className="-right-6 -top-5"
                />
                <FloatingChip
                  icon={Database}
                  title="SQL Server · PostgreSQL"
                  subtitle="EF Core · Hibernate · JPA"
                  className="-bottom-8 -left-6 [animation-delay:-3.5s]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>

      <StackTicker items={profile.stack} />
    </section>
  )
}
