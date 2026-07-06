import Link from 'next/link'
import { ArrowUpRight, ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pb-32 md:pt-28"
    >
      <div className="max-w-4xl">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          <span className="size-1.5 rounded-full bg-foreground" />
          Engineering · Business · Creative
        </p>

        <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          An Engineer with a Business Mindset{' '}
          <span className="text-muted-foreground">&amp;</span> Creative Lens
          <span className="text-muted-foreground">.</span>
        </h1>

        <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          I&apos;m a multi-talented professional blending technical engineering,
          business communication, and digital creativity. From building systems
          and analyzing markets to designing visuals and editing video — I bridge
          disciplines to turn ideas into polished, practical work.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            View Portfolio
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      <div className="mt-20 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
        <ArrowDown className="size-4 animate-bounce" />
        Scroll to explore
      </div>
    </section>
  )
}
