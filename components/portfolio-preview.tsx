import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { ProjectCard } from './project-card'
import { projects } from '@/lib/portfolio-data'

export function PortfolioPreview({ limit = 3 }: { limit?: number }) {
  const visible = projects.slice(0, limit)

  return (
    <section
      id="portfolio"
      className="mx-auto max-w-6xl border-t border-border px-6 py-24 md:py-32"
    >
      <SectionHeading
        index="03 — Portfolio"
        title="Creative & Tech Portfolio"
        description="A selection of work across engineering, design, and video — explore the full portfolio to filter by discipline."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <Link
        href="/portfolio"
        className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-foreground"
      >
        View full portfolio
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
