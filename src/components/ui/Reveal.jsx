import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/** Subtle once-only reveal used across sections. Motion respects reduced-motion via MotionConfig. */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 24,
  amount = 0.15,
  className = '',
}) {
  const Component = motion[as] ?? motion.div

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Component>
  )
}
