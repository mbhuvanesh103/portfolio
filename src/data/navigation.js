import { profile } from './profile'

/**
 * Primary navigation. Ordered to follow the page flow, with external
 * profiles grouped at the end.
 */
export const sectionNavItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const socialNavItems = [
  {
    label: 'GitHub',
    href: profile.links.github,
    external: true,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: profile.links.linkedin,
    external: true,
    icon: 'linkedin',
  },
]

/** Full list used by the mobile menu, including external profiles. */
export const navItems = [...sectionNavItems, ...socialNavItems]

export const sectionIds = sectionNavItems.map((item) => item.href.slice(1))
