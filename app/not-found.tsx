export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-mono text-xl font-bold text-ink">no such page</h1>
      <p className="mx-auto mt-4 max-w-[40ch] font-mono text-xs leading-relaxed text-muted">
        checked everywhere, not here
      </p>
      <p className="mt-6">
        <a href="/" className="font-mono text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent">
          back to boot →
        </a>
      </p>
    </main>
  );
}
