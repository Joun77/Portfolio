export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Portfolio<span className="text-muted-foreground">.</span>
        </span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} — An Engineer with a Business Mindset.
        </p>
        <a
          href="#top"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
