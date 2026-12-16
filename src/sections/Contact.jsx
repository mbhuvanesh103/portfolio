import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { profile } from '../data/profile'

const channels = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    description: 'Send a message directly to my inbox.',
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '/in/bhuvaneshm03',
    description: 'Connect with me professionally.',
    href: profile.links.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@mbhuvanesh103',
    description: 'Explore repositories and source code.',
    href: profile.links.github,
    Icon: GithubIcon,
    external: true,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/[0.05] bg-ink-900 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-45" />
        <div className="absolute -right-32 top-4 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.12),transparent_65%)] blur-2xl" />
        <div className="absolute -bottom-28 -left-28 size-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.07),transparent_65%)] blur-2xl" />
      </div>

      <Container>
        <SectionHeader
          index="06"
          label="Contact"
          title="Let's talk about building reliable software."
          description="Have a question, an idea, or a project in mind? Reach out directly through any of the channels below."
        />

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {channels.map((channel, index) => {
            const { Icon } = channel
            return (
              <Reveal
                key={channel.id}
                delay={0.06 + index * 0.07}
                className="h-full"
              >
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5 transition-[border-color,transform,background-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-copper-500/35 hover:bg-ink-950/90 hover:shadow-[0_28px_70px_-34px_rgba(242,106,33,0.5)] sm:p-6 lg:p-5 xl:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-16 size-40 rounded-full bg-copper-500/[0.14] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-xl border border-copper-500/25 bg-copper-500/[0.08] text-copper-400 transition-colors duration-500 group-hover:border-copper-500/50 group-hover:bg-copper-500/[0.15] group-hover:text-copper-300"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-8 place-items-center rounded-full border border-white/10 text-bone-400 transition-all duration-300 group-hover:border-copper-500/40 group-hover:bg-copper-500/10 group-hover:text-copper-300"
                    >
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <p className="relative mt-6 font-mono text-[9.5px] uppercase tracking-[0.24em] text-bone-500">
                    {channel.label}
                  </p>
                  <p className="relative mt-2 break-words font-display text-[1.05rem] font-semibold tracking-[-0.015em] text-bone-50 transition-colors duration-300 group-hover:text-copper-200 sm:text-[1.1rem] lg:text-[0.94rem] xl:text-[1.05rem]">
                    {channel.value}
                  </p>
                  <p className="relative mt-2 text-[13.5px] leading-relaxed text-bone-400">
                    {channel.description}
                  </p>

                  {channel.external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-copper-500 via-copper-500/40 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] text-bone-500">
            <MapPin aria-hidden="true" className="size-3.5 text-copper-500/80" />
            <span className="text-bone-300">{profile.name}</span>
            <span aria-hidden="true"> · </span>
            Based in {profile.location}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
