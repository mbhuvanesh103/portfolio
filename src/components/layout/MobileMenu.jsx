import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { profile } from '../../data/profile'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import ResumeLink from '../ui/ResumeLink'

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon }
const EASE = [0.22, 1, 0.36, 1]

const panelVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.28,
      ease: 'easeOut',
      staggerChildren: 0.055,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn', staggerChildren: 0.03 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.16, ease: 'easeIn' } },
}

const lineVariants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.55, ease: EASE } },
  exit: { scaleX: 0, transition: { duration: 0.16 } },
}

function NavLinkInner({ index, label, Icon, external = false }) {
  const Arrow = external ? ArrowUpRight : ArrowRight

  return (
    <>
      <span className="flex items-baseline gap-3.5">
        <span
          aria-hidden="true"
          className="font-mono text-[10px] tabular-nums text-copper-500/90 sm:text-[10.5px]"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="inline-flex items-center gap-2.5 font-display text-[clamp(1.15rem,2.7vh,1.4rem)] font-semibold leading-tight tracking-[-0.02em] text-bone-50 transition-colors duration-300 group-hover:text-copper-300 sm:text-[1.75rem]">
          {Icon ? (
            <Icon className="size-4 text-bone-400 transition-colors duration-300 group-hover:text-copper-400 sm:size-[1.15rem]" />
          ) : null}
          {label}
        </span>
      </span>
      <span className="grid size-[clamp(1.5rem,3.4vh,1.75rem)] shrink-0 place-items-center rounded-full border border-white/10 text-bone-400 transition-all duration-300 group-hover:border-copper-500/40 group-hover:bg-copper-500/10 group-hover:text-copper-300 sm:size-8">
        <Arrow
          aria-hidden="true"
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4"
        />
      </span>
    </>
  )
}

export default function MobileMenu({ open, onClose, onAnchorNavigate }) {
  const panelRef = useRef(null)
  useLockBodyScroll(open)

  /* Focus management, focus trap and Escape-to-close while the panel is open */
  useEffect(() => {
    if (!open) return undefined

    const panelEl = panelRef.current
    const toggle = document.getElementById('mobile-menu-toggle')
    const previouslyFocused = document.activeElement

    const getFocusable = () => {
      const links = panelEl
        ? Array.from(panelEl.querySelectorAll('a[href], button:not([disabled])'))
        : []
      return [toggle, ...links].filter(Boolean)
    }

    panelEl?.querySelector('a[href]')?.focus({ preventScroll: true })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        toggle?.focus()
        return
      }
      if (event.key !== 'Tab') return

      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement

      if (event.shiftKey) {
        if (current === first || !items.includes(current)) {
          event.preventDefault()
          last.focus()
        }
      } else if (current === last || !items.includes(current)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (
        previouslyFocused instanceof HTMLElement &&
        document.contains(previouslyFocused)
      ) {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [open, onClose])

  /* Close automatically when the viewport grows into the desktop layout */
  useEffect(() => {
    if (!open) return undefined
    const query = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (event.matches) onClose()
    }
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          variants={panelVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-950/[0.97] backdrop-blur-2xl lg:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="blueprint-grid absolute inset-0 opacity-80" />
            <div className="absolute -right-24 -top-24 size-[22rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.20),transparent_65%)] blur-2xl" />
            <div className="noise-layer absolute inset-0 opacity-[0.05] mix-blend-soft-light" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pb-5 pt-[72px] sm:px-8 sm:pb-8 sm:pt-24">
            <motion.p
              variants={itemVariants}
              className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-bone-400"
            >
              <span aria-hidden="true" className="text-copper-500">
                //
              </span>
              Navigation
            </motion.p>

            <nav aria-label="Mobile" className="mt-3 sm:mt-5">
              <ul className="border-t border-white/[0.07]">
                {navItems.map((navItem, index) => {
                  const Icon = navItem.icon ? iconMap[navItem.icon] : null
                  const linkClass =
                    'group flex items-center justify-between gap-4 py-[clamp(0.2rem,0.85vh,0.5rem)] pl-1 pr-1 sm:py-2.5'
                  return (
                    <motion.li
                      key={navItem.label}
                      variants={itemVariants}
                      className="border-b border-white/[0.07]"
                    >
                      {navItem.external ? (
                        <a
                          href={navItem.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className={linkClass}
                        >
                          <NavLinkInner
                            index={index}
                            label={navItem.label}
                            Icon={Icon}
                            external
                          />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <a
                          href={navItem.href}
                          onClick={(event) =>
                            onAnchorNavigate(event, navItem.href)
                          }
                          className={linkClass}
                        >
                          <NavLinkInner
                            index={index}
                            label={navItem.label}
                            Icon={Icon}
                          />
                        </a>
                      )}
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            <motion.div variants={itemVariants} className="mt-5 sm:mt-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone-400">
                  Resumes
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-white/[0.07]"
                />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 sm:mt-4 sm:gap-2.5">
                {profile.resumes.map((resume) => (
                  <ResumeLink
                    key={resume.id}
                    resume={resume}
                    onClick={onClose}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-auto pt-5 sm:pt-10">
              <motion.span
                variants={lineVariants}
                aria-hidden="true"
                className="mb-3 block h-px origin-left bg-white/[0.07] sm:mb-5"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  aria-label="GitHub (opens in a new tab)"
                  className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-bone-200 transition-colors duration-300 hover:border-copper-500/40 hover:text-copper-300"
                >
                  <GithubIcon className="size-[18px]" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  aria-label="LinkedIn (opens in a new tab)"
                  className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-bone-200 transition-colors duration-300 hover:border-copper-500/40 hover:text-copper-300"
                >
                  <LinkedinIcon className="size-[18px]" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={onClose}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-copper-500/25 bg-copper-500/10 px-4 font-mono text-[11px] font-medium text-copper-200 transition-colors duration-300 hover:border-copper-500/50 hover:bg-copper-500/15"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  {profile.email}
                </a>
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-bone-500 sm:mt-5">
                <span className="text-bone-300">{profile.name}</span>
                <span aria-hidden="true"> · </span>
                {profile.location}
              </p>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
