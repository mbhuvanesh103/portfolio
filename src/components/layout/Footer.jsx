import { ArrowUp, Mail } from 'lucide-react'
import { sectionNavItems, socialNavItems } from '../../data/navigation'
import { profile } from '../../data/profile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import Container from '../ui/Container'
import Logo from '../ui/Logo'

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon }

/* Evaluated on each page load so the copyright year stays current. */
const currentYear = new Date().getFullYear()

export default function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    window.history.replaceState(null, '', '#home')
  }

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-copper-500/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-40" />
        <div className="absolute -bottom-32 right-0 size-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.08),transparent_65%)] blur-2xl" />
      </div>

      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 xl:col-span-5">
            <Logo />
            <p className="mt-5 font-display text-[15px] font-medium tracking-[-0.01em] text-bone-200 lg:text-[13.5px] xl:text-[15px]">
              Java Backend Developer{' '}
              <span className="text-copper-500">|</span>{' '}
              .NET Developer
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone-400">
              Building REST APIs, backend applications, database-driven systems,
              and responsive interfaces.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone-500">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {sectionNavItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 rounded-md text-sm text-bone-300 transition-colors duration-300 hover:text-bone-50"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-copper-500 transition-[width] duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4 xl:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone-500">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-md text-sm text-bone-300 transition-colors duration-300 hover:text-bone-50"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-4 shrink-0 text-bone-500 transition-colors duration-300 group-hover:text-copper-400"
                  />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              {socialNavItems.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-md text-sm text-bone-300 transition-colors duration-300 hover:text-bone-50"
                    >
                      <Icon className="size-4 shrink-0 text-bone-500 transition-colors duration-300 group-hover:text-copper-400" />
                      {item.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10.5px] tracking-[0.12em] text-bone-500">
            © {currentYear}{' '}
            <span className="text-bone-300">{profile.name}</span>. All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-200 transition-[border-color,color,background-color] duration-300 hover:border-copper-500/40 hover:bg-copper-500/[0.08] hover:text-copper-200"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 text-copper-400 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </Container>
    </footer>
  )
}
