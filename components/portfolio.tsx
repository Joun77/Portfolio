'use client'

import { useState } from 'react'
import { SectionHeading } from './section-heading'
import { ProjectCard } from './project-card'
import { filters, projects, type Filter } from '@/lib/portfolio-data'

interface PortfolioProps {
  /** Section index label shown above the title. */
  index?: string
  /** Whether to show the top border. */
  hasBorder?: boolean
}

export function Portfolio({
  index = '03 — Portfolio',
  hasBorder = true,
}: PortfolioProps) {
  const [active, setActive] = useState<Filter>('All')

  const visible =
    active === 'All'
      ? projects
      : projects.filter((project) => project.category === active)

  return (
    <section
      id="portfolio"
      className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${
        hasBorder ? 'border-t border-border' : ''
      }`}
    >
      <SectionHeading
        index={index}
        title="Creative & Tech Portfolio"
        description="Work across engineering, design, and video — filter by discipline to explore each craft."
      />

      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const selected = active === filter
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selected
                  ? 'bg-foreground text-background'
                  : 'border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
