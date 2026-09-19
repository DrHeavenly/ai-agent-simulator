import Link from "next/link";

/**
 * The standing disclosure, in the page furniture. The facts a game owes its
 * player — that the save lives in this browser, and where the old build
 * went — are still on every page; they just no longer stand between the
 * player and the first click.
 */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
        <p className="font-sans text-xs leading-relaxed text-faint">
          Your save lives in this browser&apos;s localStorage — export it from
          the stats panel before switching devices. The retired vanilla build
          is archived, not shipped.
        </p>
        <nav
          aria-label="About this game"
          className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs"
        >
          <Link
            href="/play"
            className="tap text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent"
          >
            How the game is played
          </Link>
        </nav>
      </div>
    </footer>
  );
}
