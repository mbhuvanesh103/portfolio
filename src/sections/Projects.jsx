import { ArrowUpRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { GithubIcon } from '../components/ui/BrandIcons'
import Container from '../components/ui/Container'
import ProjectVisual from '../components/ui/ProjectVisual'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { projects } from '../data/projects'

function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 hover:border-copper-500/30 hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)] ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-copper-500/70 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div
        className={`relative overflow-hidden border-b border-white/[0.06] bg-ink-950/60 ${
          featured
            ? 'h-64 sm:h-72 lg:col-span-6 lg:h-auto lg:min-h-[352px] lg:border-b-0 lg:border-r xl:col-span-7'
            : 'h-56 sm:h-60'
        }`}
      >
        <ProjectVisual variant={project.visual} />
      </div>

      <div
        className={`relative flex flex-1 flex-col p-6 sm:p-7 ${
          featured
            ? 'lg:col-span-6 lg:justify-center lg:p-8 xl:col-span-5 xl:p-10'
            : 'lg:p-7'
        }`}
      >
        <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="text-copper-500">{project.index}</span>
          <span aria-hidden="true" className="h-px w-5 bg-copper-500/50" />
          <span className="text-bone-400">{project.category}</span>
        </p>

        <h3 className="mt-3 font-display text-[1.4rem] font-semibold leading-[1.15] tracking-[-0.025em] text-bone-50 sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 text-[14.5px] leading-relaxed text-bone-300">
          {project.description}
        </p>

        <ul
          aria-label={`${project.title} technology stack`}
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] leading-none text-bone-200 transition-colors duration-300 group-hover:border-white/[0.13] group-hover:text-bone-100"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className={`flex flex-wrap items-center gap-3 pt-7 ${featured ? '' : 'mt-auto'}`}>
          <Button
            href={project.github}
            external
            variant="ghost"
            size="sm"
            icon={GithubIcon}
            iconRight={ArrowUpRight}
          >
            View on GitHub
          </Button>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [featuredProject, ...otherProjects] = projects

  return (
    <section
      id="projects"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/[0.05] bg-ink-950 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-50" />
        <div className="absolute -left-48 top-1/4 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.10),transparent_65%)] blur-2xl" />
        <div className="absolute -right-32 bottom-0 size-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.07),transparent_65%)] blur-2xl" />
      </div>

      <Container>
        <SectionHeader
          index="03"
          label="Projects"
          title="Selected work, from API to interface."
          description="Projects that show how I structure backends, model data, and build the interfaces around them."
        />

        <div className="mt-12 space-y-4 lg:mt-16 lg:space-y-5">
          {featuredProject ? (
            <Reveal>
              <ProjectCard project={featuredProject} featured />
            </Reveal>
          ) : null}

          {otherProjects.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
              {otherProjects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={0.06 + index * 0.06}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
