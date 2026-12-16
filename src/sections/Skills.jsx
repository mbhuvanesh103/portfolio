import {
  CodeXml,
  Coffee,
  Database,
  Layers,
  MonitorSmartphone,
  Sparkles,
  Wrench,
} from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { skillGroups } from '../data/skills'

const iconMap = {
  code: CodeXml,
  coffee: Coffee,
  layers: Layers,
  monitor: MonitorSmartphone,
  database: Database,
  wrench: Wrench,
  sparkles: Sparkles,
}

function GroupHeading({ group, iconClassName = 'size-[18px]' }) {
  const Icon = iconMap[group.icon] ?? CodeXml

  return (
    <div className="flex items-center gap-3.5">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-xl border border-copper-500/25 bg-copper-500/[0.08] text-copper-400 transition-colors duration-500 group-hover:border-copper-500/50 group-hover:bg-copper-500/[0.14] group-hover:text-copper-300"
      >
        <Icon className={iconClassName} />
      </span>
      <div>
        <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-bone-500">
          {group.index}
        </p>
        <h3 className="mt-1 font-display text-[15.5px] font-semibold tracking-[-0.01em] text-bone-50">
          {group.title}
        </h3>
      </div>
    </div>
  )
}

function SkillCard({ group }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5 transition-[border-color,transform,background-color] duration-500 hover:-translate-y-1 hover:border-copper-500/30 hover:bg-ink-950/90 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 size-36 rounded-full bg-copper-500/[0.13] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <GroupHeading group={group} />

      <ul className="relative mt-5 flex flex-wrap gap-1.5">
        {group.items.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[12.5px] font-medium leading-none text-bone-200 transition-[border-color,color] duration-300 group-hover:border-white/[0.11] group-hover:text-bone-100"
          >
            <span
              aria-hidden="true"
              className="size-1 shrink-0 rounded-full bg-copper-500/80"
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

function WideSkillCard({ group }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5 transition-[border-color,background-color] duration-500 hover:border-copper-500/30 hover:bg-ink-950/90 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-20 size-48 rounded-full bg-copper-500/[0.12] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <GroupHeading group={group} />

        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {group.items.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[13px] font-medium leading-none text-bone-200 transition-[border-color,color] duration-300 group-hover:border-white/[0.11] group-hover:text-bone-100"
            >
              <span
                aria-hidden="true"
                className="size-1 shrink-0 rounded-full bg-copper-500/80"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Skills() {
  const standardGroups = skillGroups.filter((group) => !group.wide)
  const wideGroups = skillGroups.filter((group) => group.wide)

  return (
    <section
      id="skills"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/[0.05] bg-ink-900 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-45" />
        <div className="absolute -right-40 top-0 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.10),transparent_65%)] blur-2xl" />
        <div className="absolute -bottom-24 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.06),transparent_65%)] blur-2xl" />
      </div>

      <Container>
        <SectionHeader
          index="02"
          label="Skills"
          title="The stack I build with."
          description="A working toolkit that spans Java and .NET backends, relational databases, responsive frontends, and the AI tools I use while developing."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {standardGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>

        {wideGroups.map((group) => (
          <Reveal key={group.id} delay={0.1} className="mt-4 lg:mt-5">
            <WideSkillCard group={group} />
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
