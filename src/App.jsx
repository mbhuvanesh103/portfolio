import { MotionConfig } from 'framer-motion'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './sections/About'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh overflow-x-clip bg-ink-950 text-bone-100">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-copper-500 focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
