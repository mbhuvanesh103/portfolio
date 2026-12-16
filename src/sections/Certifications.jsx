import {
  BadgeCheck,
  Braces,
  Globe,
  Layers,
  MonitorSmartphone,
} from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { certifications } from '../data/certifications'

const iconMap = {
  csharp: Braces,
  globe: Globe,
  layers: Layers,
  monitor: MonitorSmartphone,
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/[0.05] bg-ink-950 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-50" />
        <div className="absolute -left-44 top-10 size-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.10),transparent_65%)] blur-2xl" />
        <div className="absolute -right-32 bottom-0 size-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.07),transparent_65%)] blur-2xl" />
        <span className="absolute right-[9%] top-20 hidden font-mono text-sm text-copper-500/40 lg:block">
          +
        </span>
      </div>

      <Container>
        <SectionHeader
          index="05"
          label="Certifications"
          title="Credentials that back the craft."
          description="Certifications and internship credentials across C#, web development, and full-stack development."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-5">
          {certifications.map((entry, index) => {
            const Icon = iconMap[entry.icon] ?? BadgeCheck
            const multiple = entry.organizations.length > 1

            return (
              <Reveal
                key={entry.id}
                delay={Math.min(index * 0.06, 0.18)}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 p-5 transition-[border-color,transform,background-color] duration-500 hover:-translate-y-1 hover:border-copper-500/30 hover:bg-ink-900 sm:p-6 lg:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-16 size-40 rounded-full bg-copper-500/[0.13] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-xl border border-copper-500/25 bg-copper-500/[0.08] text-copper-400 transition-colors duration-500 group-hover:border-copper-500/50 group-hover:bg-copper-500/[0.14] group-hover:text-copper-300"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="pt-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone-500">
                      Certification {entry.index}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-bone-50 sm:text-[1.3rem]">
                    {entry.title}
                  </h3>

                  <div className="relative mt-auto pt-6">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone-500">
                      {multiple
                        ? 'Issuing organizations'
                        : 'Issuing organization'}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.organizations.map((org) => (
                        <li
                          key={org}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12.5px] font-medium leading-none text-bone-200 transition-colors duration-300 group-hover:border-copper-500/20 group-hover:text-bone-100"
                        >
                          <BadgeCheck
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-copper-400"
                          />
                          {org}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-copper-500 via-copper-500/40 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
