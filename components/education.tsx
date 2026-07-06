import { GraduationCap, Languages } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { degrees } from '@/lib/education-data'

const iconMap = {
  GraduationCap,
  Languages,
}

interface EducationProps {
  /** Whether to show the top border. */
  hasBorder?: boolean
}

export function Education({ hasBorder = true }: EducationProps) {
  return (
    <section
      id="education"
      className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${
        hasBorder ? 'border-t border-border' : ''
      }`}
    >
      <SectionHeading
        index="02 — Education"
        title="A Double Degree"
        description="Two complementary disciplines, studied in parallel — the technical and the commercial."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {degrees.map((degree) => {
          const Icon = iconMap[degree.icon] || GraduationCap
          return (
            <article
              key={degree.institution}
              className="group flex flex-col rounded-2xl border border-border p-8 transition-colors hover:bg-muted/40 md:p-10"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-border overflow-hidden bg-muted">
                  {degree.logo ? (
                    <img
                      src={degree.logo}
                      alt={degree.institution}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Icon className="size-5 text-foreground" />
                  )}
                </span>
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {degree.focus}
                </span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {degree.field}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {degree.institution}
              </p>
              <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
                {degree.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
