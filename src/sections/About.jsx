import { Coffee, GraduationCap, Layers } from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { about } from '../data/about'
import { profile } from '../data/profile'

const interestIcons = { coffee: Coffee, layers: Layers }

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/[0.05] bg-ink-950 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-50" />
        <div className="absolute -left-48 top-10 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.10),transparent_65%)] blur-2xl" />
        <div className="absolute -right-32 bottom-0 size-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.06),transparent_65%)] blur-2xl" />
        <span className="absolute right-[8%] top-14 hidden font-mono text-sm text-copper-500/40 lg:block">
          +
        </span>
      </div>

      <Container>
        <SectionHeader
          index="01"
          label="About"
          title={
            <>
              Backend-focused, with an engineer&apos;s mindset.
            </>
          }
          description="I like the parts of software that have to hold up — API contracts, data models, and the architecture that connects them."
        />

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Narrative */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-bone-200 sm:text-[17px]">
              I&apos;m{' '}
              <span className="font-medium text-bone-50">Bhuvanesh M</span>, a
              B.Tech Artificial Intelligence and Data Science student at Anand
              Institute of Higher Technology, with a GPA of 7.98 and an
              expected graduation in 2027.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-bone-300 sm:text-base">
              My core interests are{' '}
              <span className="text-bone-100">Java Backend Development</span>{' '}
              and <span className="text-bone-100">.NET Development</span>. I
              have experience building REST APIs, backend applications,
              database-driven systems, and responsive interfaces.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-white/[0.07] pt-5">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-copper-500"
              />
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-bone-500">
                <span className="text-bone-300">{profile.name}</span>
                <span aria-hidden="true"> · </span>
                {profile.location}
              </p>
            </div>
          </Reveal>

          {/* Blueprint record */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <Reveal delay={0.08} className="sm:col-span-2">
              <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-copper-500/70 to-transparent"
                />
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] bg-white/[0.02] px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone-400 sm:px-6">
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap
                      aria-hidden="true"
                      className="size-3.5 text-copper-400"
                    />
                    Academic record
                  </span>
                  <span aria-hidden="true" className="text-bone-500">
                    Fig. 02
                  </span>
                </div>
                <div className="px-5 py-6 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-400">
                    Degree
                  </p>
                  <h3 className="mt-2 max-w-md font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-bone-50 sm:text-[1.4rem]">
                    {about.degree}
                  </h3>
                  <p className="mt-4 border-l-2 border-copper-500/60 pl-3.5 text-[14.5px] leading-relaxed text-bone-300">
                    {about.institution}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 p-5 transition-colors duration-500 hover:border-copper-500/30 sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-copper-500/[0.12] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-400">
                    GPA
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-copper-500/70"
                  >
                    +
                  </span>
                </div>
                <p className="mt-3 font-display text-5xl font-bold leading-none tracking-[-0.04em] text-bone-50 sm:text-[3.4rem]">
                  {about.gpa}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
                  {about.degreeShort}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 p-5 transition-colors duration-500 hover:border-copper-500/30 sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-copper-500/[0.12] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-400">
                    Expected graduation
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-copper-500/70"
                  >
                    +
                  </span>
                </div>
                <p className="mt-3 font-display text-5xl font-bold leading-none tracking-[-0.04em] text-bone-50 sm:text-[3.4rem]">
                  {about.graduation}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
                  {about.degreeShort}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.26} className="sm:col-span-2">
              <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-400">
                  Interested in
                </span>
                <ul className="flex flex-wrap gap-2">
                  {about.interests.map((interest) => {
                    const Icon =
                      interestIcons[
                        interest.startsWith('Java') ? 'coffee' : 'layers'
                      ]
                    return (
                      <li
                        key={interest}
                        className="inline-flex items-center gap-2 rounded-lg border border-copper-500/25 bg-copper-500/[0.08] px-3 py-2 font-display text-[13px] font-medium text-bone-50"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-3.5 text-copper-400"
                        />
                        {interest}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
