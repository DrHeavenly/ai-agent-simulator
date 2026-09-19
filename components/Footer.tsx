import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-3xl px-5 py-10 font-mono sm:px-6">
        <p className="text-xs leading-relaxed text-faint">
          // save lives in this browser's localStorage — export it from stats before switching rigs.
        </p>
        <nav aria-label="About this game" className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <Link href="/play" className="tap text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent">
            [manual]
          </Link>
        </nav>
      </div>
    </footer>
  );
}
