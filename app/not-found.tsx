export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-2xl text-ink">No such layer.</h1>
      <p className="mx-auto mt-4 max-w-[40ch] font-sans text-sm leading-relaxed text-muted">
        The swarm looked everywhere. Try the library instead.
      </p>
      <p className="mt-6">
        <a href="/" className="font-sans text-sm text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent">
          Back to the library →
        </a>
      </p>
    </main>
  );
}
