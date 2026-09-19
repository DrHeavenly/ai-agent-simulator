import Link from "next/link";

/** Status lamp, at wordmark scale. */
function Mark() {
  return (
    <svg viewBox="0 0 100 100" width={17} height={17} aria-hidden="true"
      className="shrink-0 text-accent" fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx={50} cy={50} r={38} strokeWidth={9} opacity={0.5} />
      <circle cx={50} cy={50} r={14} fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-paper/90 backdrop-blur-sm">
      <nav aria-label="Primary" className="relative mx-auto flex h-[var(--header-h)] max-w-5xl items-center gap-2.5 px-4 font-mono sm:gap-5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-mono text-[0.8125rem] font-semibold tracking-[0.08em] text-ink transition-colors hover:text-ink">
          <Mark />
          <span className="hidden sm:inline">AI_AGENT_SIM</span>
          <span className="sm:hidden">AASI</span>
        </Link>
        <span className="pill hidden sm:inline-flex" aria-hidden="true">online</span>
        <Link href="/play" className="hidden shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-ink lg:inline">
          [play]
        </Link>
        <details className="shrink-0 lg:hidden">
          <summary className="-my-2 flex cursor-pointer list-none items-center py-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint marker:content-none [&::-webkit-details-marker]:hidden">
            menu
          </summary>
          <div className="absolute left-0 top-[calc(100%+0.5rem)] z-40 w-full max-w-sm border border-[var(--rule-strong)] bg-[var(--raised)] py-1.5 shadow-2xl shadow-black/50">
            <Link href="/play" className="block px-4 py-3 font-mono text-xs text-body hover:bg-[var(--hover)] hover:text-ink">
              [play]
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
