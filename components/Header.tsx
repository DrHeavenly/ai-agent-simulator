import Link from "next/link";

/** The lab's bench lamp, at wordmark scale. */
function Mark() {
  return (
    <svg viewBox="0 0 100 100" width={17} height={17} aria-hidden="true"
      className="shrink-0 text-accent/80" fill="none" stroke="currentColor" strokeLinecap="round">
      <line x1={28} y1={66} x2={72} y2={66} strokeWidth={7} />
      <line x1={50} y1={66} x2={50} y2={34} strokeWidth={7} />
      <path d="M50 24 L62 38 L38 38 Z" strokeWidth={7} />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-paper/90 backdrop-blur-sm">
      <nav aria-label="Primary" className="relative mx-auto flex h-[var(--header-h)] max-w-5xl items-center gap-2.5 px-4 sm:gap-5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-serif text-[0.9375rem] tracking-wide text-ink transition-colors hover:text-ink">
          <Mark />
          <span className="hidden sm:inline">AI Agent Simulator</span>
          <span className="sm:hidden">AASI</span>
        </Link>
        <Link href="/play" className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-ink lg:inline">
          Play
        </Link>
        <details className="shrink-0 lg:hidden">
          <summary className="-my-2 flex cursor-pointer list-none items-center py-2 font-sans text-[0.625rem] uppercase tracking-[0.14em] text-faint marker:content-none [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute left-0 top-[calc(100%+0.5rem)] z-40 w-full max-w-sm border border-[var(--rule-strong)] bg-[var(--raised)] py-1.5 shadow-2xl shadow-black/50">
            <Link href="/play" className="block px-4 py-3 text-xs text-body hover:bg-[var(--hover)] hover:text-ink">
              Play
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
