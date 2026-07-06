import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { roles, badgeStyles } from '@/lib/experience-data'

interface ExperienceProps {
  /** Show only the first N roles (used on the home page preview). */
  limit?: number
  /** Show a "View all" link to the full page. */
  showViewAll?: boolean
  /** Section index label shown above the title. */
  index?: string
  /** Whether to show the top border. */
  hasBorder?: boolean
}

export function Experience({
  limit,
  showViewAll = false,
  index = '01 — Experience',
  hasBorder = true,
}: ExperienceProps) {
  const visible = typeof limit === 'number' ? roles.slice(0, limit) : roles

  return (
    <section
      id="experience"
      className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${
        hasBorder ? 'border-t border-border' : ''
      }`}
    >
      <SectionHeading
        index={index}
        title="Experience & Volunteering"
        description="A multi-disciplinary path across engineering, creative work, and community programs — organized as a single, readable timeline."
      />

      <ol className="relative border-l border-border pl-8 md:pl-10">
        {visible.map((role) => (
          <li key={`${role.title}-${role.date}`} className="relative pb-12 last:pb-0">
            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute -left-[41px] top-1 flex size-4 items-center justify-center rounded-full border border-border bg-background md:-left-[49px]"
            >
              <span className="size-1.5 rounded-full bg-foreground" />
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[role.badge]}`}
              >
                {role.badge}
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {role.date}
              </span>
            </div>

            <div className="mt-4 flex gap-4 items-start">
              {role.logo && (
                <div className="size-10 rounded-lg border border-border overflow-hidden bg-muted shrink-0 mt-0.5">
                  <img
                    src={role.logo}
                    alt={role.org}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {role.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{role.org}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2">
              {role.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-pretty text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      {showViewAll && (
        <Link
          href="/experience"
          className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground"
        >
          View full experience
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </section>
  )
}
