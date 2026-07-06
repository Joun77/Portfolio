import { Cpu, PenTool, Globe } from 'lucide-react'
import { SectionHeading } from './section-heading'

const categories = [
  {
    icon: Cpu,
    title: 'Technical & Engineering',
    items: [
      'Systems Design',
      'Python & Automation',
      'Electronics & IoT',
      'Web Development',
      'Data Analysis',
    ],
  },
  {
    icon: PenTool,
    title: 'Creative',
    items: [
      'Graphic Design',
      'Video Editing',
      'Branding & Identity',
      'Motion Graphics',
      'Layout & Typography',
    ],
  },
  {
    icon: Globe,
    title: 'Languages & Business',
    items: [
      'Lao — Native',
      'English — Professional',
      'Business English',
      'Technical Writing',
      'Client Communication',
    ],
  },
]

export function Skills() {
  return (
    <section className="mx-auto max-w-6xl border-t border-border px-6 py-24 md:py-32">
      <SectionHeading
        index="04 — Skills"
        title="What I Bring"
        description="A cross-disciplinary toolkit spanning technical execution, digital creativity, and clear business communication."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.title}
            className="rounded-2xl border border-border p-8"
          >
            <span className="mb-6 inline-flex size-11 items-center justify-center rounded-full border border-border">
              <category.icon className="size-5 text-foreground" />
            </span>
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {category.title}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
