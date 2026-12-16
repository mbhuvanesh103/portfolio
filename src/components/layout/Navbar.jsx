import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import {
  sectionIds,
  sectionNavItems,
  socialNavItems,
} from '../../data/navigation'
import { profile } from '../../data/profile'
import useActiveSection from '../../hooks/useActiveSection'
import useScrolled from '../../hooks/useScrolled'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import Button from '../ui/Button'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import MobileMenu from './MobileMenu'

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const activeSection = useActiveSection(sectionIds)
  const closeMenu = useCallback(() => setOpen(false), [])

  /* Smooth-scroll to in-page anchors, letting the page unlock first on mobile */
  const handleAnchor = useCallback((event, href) => {
    if (typeof href !== 'string' || !href.startsWith('#')) return
    event.preventDefault()
    setOpen(false)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroll = () => {
      const target = document.querySelector(href)
      if (!target) return
      target.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', href)
    }

    if (reduce) scroll()
    else window.setTimeout(scroll, 90)
  }, [])

  const elevated = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,height] duration-500 ${
          elevated
            ? 'h-16 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl'
            : 'h-20 border-b border-transparent bg-transparent'
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-4">
          <Logo onClick={(event) => handleAnchor(event, '#home')} />

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {sectionNavItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleAnchor(event, item.href)}
                  className={`group relative inline-flex items-center rounded-lg px-2 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em] transition-colors duration-300 hover:text-bone-50 xl:px-3 xl:text-[10.5px] xl:tracking-[0.16em] ${
                    isActive ? 'text-bone-50' : 'text-bone-300'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 bottom-1 h-px origin-left bg-copper-500 transition-transform duration-300 xl:inset-x-3 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-1.5 xl:flex">
              {socialNavItems.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opens in a new tab)`}
                    className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-bone-300 transition-colors duration-300 hover:border-copper-500/40 hover:bg-copper-500/[0.06] hover:text-copper-300"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>

            <div className="hidden lg:block">
              <Button
                href={`mailto:${profile.email}`}
                size="sm"
                iconRight={ArrowUpRight}
              >
                Let&apos;s talk
              </Button>
            </div>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-bone-50 transition-colors duration-300 hover:border-copper-500/40 hover:text-copper-300 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="grid place-items-center"
                >
                  {open ? (
                    <X aria-hidden="true" className="size-5" />
                  ) : (
                    <Menu aria-hidden="true" className="size-5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Container>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-copper-500/70 to-transparent transition-opacity duration-500 ${
            scrolled && !open ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </header>

      <MobileMenu
        open={open}
        onClose={closeMenu}
        onAnchorNavigate={handleAnchor}
      />
    </>
  )
}
