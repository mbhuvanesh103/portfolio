import { useEffect, useState } from 'react'

/** Returns the id of the section currently under the sticky header. */
export default function useActiveSection(sectionIds, offset = 140) {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      let current = sectionIds[0] ?? ''

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top + scrollY - offset <= scrollY) {
          current = id
        }
      }

      const doc = document.documentElement
      const lastId = sectionIds[sectionIds.length - 1]
      if (
        lastId &&
        document.getElementById(lastId) &&
        window.innerHeight + scrollY >= doc.scrollHeight - 4
      ) {
        current = lastId
      }

      setActive((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds, offset])

  return active
}
