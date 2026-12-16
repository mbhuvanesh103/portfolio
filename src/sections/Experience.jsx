import {
  Briefcase,
  Building2,
  Globe,
  Layers,
  MonitorSmartphone,
  Wifi,
} from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { experience } from '../data/experience'

const roleIcons = {
  monitor: MonitorSmartphone,
  layers: Layers,
  globe: Globe,
}

const typeIcons = {
  Remote: Wifi,
  Virtual: Globe,
}

export default function Experience() {
  return (
    <section
      id="experience"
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
          index="04"
          label="Experience"
          title="Internships that shaped how I build."
          description="Three internship experiences across frontend development, full-stack workflows, and web development."
        />

        <ol className="relative mt-12 space-y-4 lg:mt-16 lg:space-y-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-px bg-linear-to-b from-copper-500/70 via-white/10 to-transparent"
          />

          {experience.map((entry, index) => {
            const RoleIcon = roleIcons[entry.icon] ?? Briefcase
            const TypeIcon = typeIcons[entry.type] ?? Briefcase
            const hasHighlights = entry.highlights.length > 0

            return (
              <li key={entry.id} className="relative pl-12 sm:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 z-10 grid size-10 place-items-center rounded-xl border border-copper-500/40 bg-ink-900 font-mono text-[10px] font-semibold tracking-[0.06em] text-copper-300 shadow-[0_0_0_5px_var(--color-ink-900)] sm:top-7"
                >
                  {entry.index}
                </span>

                <Reveal delay={Math.min(index * 0.07, 0.21)}>
                  <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5 transition-[border-color,background-color] duration-500 hover:border-copper-500/30 hover:bg-ink-950/90 sm:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-copper-500/[0.12] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div
                      className={`relative grid gap-6 ${
                        hasHighlights ? 'lg:grid-cols-12 lg:gap-8' : ''
                      }`}
                    >
                      <div className={hasHighlights ? 'lg:col-span-5' : ''}>
                        <div className="flex items-start gap-3.5">
                          <span
                            aria-hidden="true"
                            className="grid size-11 shrink-0 place-items-center rounded-xl border border-copper-500/25 bg-copper-500/[0.08] text-copper-400 transition-colors duration-500 group-hover:border-copper-500/50 group-hover:bg-copper-500/[0.14] group-hover:text-copper-300"
                          >
                            <RoleIcon className="size-5" />
                          </span>

                          <div className="min-w-0">
                            <h3 className="font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-bone-50 sm:text-xl">
                              {entry.role}
                            </h3>
                            <p className="mt-2 flex items-center gap-1.5 text-sm text-bone-200">
                              <Building2
                                aria-hidden="true"
                                className="size-3.5 shrink-0 text-bone-500"
                              />
                              {entry.organization}
                            </p>

                            {entry.description ? (
                              <p className="mt-3 text-[14px] leading-relaxed text-bone-300">
                                {entry.description}
                              </p>
                            ) : null}

                            <div className="mt-3.5 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-copper-500/25 bg-copper-500/[0.08] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-copper-300">
                                <TypeIcon
                                  aria-hidden="true"
                                  className="size-3"
                                />
                                {entry.type}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-bone-400">
                                <Briefcase
                                  aria-hidden="true"
                                  className="size-3"
                                />
                                Internship
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {hasHighlights ? (
                        <div className="lg:col-span-7">
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-bone-500">
                            {entry.highlightsLabel ?? 'Responsibilities'}
                          </p>
                          <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3 lg:grid-cols-1 xl:grid-cols-2 xl:gap-x-7">
                            {entry.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 text-[14px] leading-relaxed text-bone-300"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[7px] size-1.5 shrink-0 rotate-45 border border-copper-500/70 bg-copper-500/30"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
