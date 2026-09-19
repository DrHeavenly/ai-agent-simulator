/* The game shell. Sim modules land in lib/game/ next; this route is the map
   of what the machine will fill — fleet, resets, frontier, mesh. */

export default function PlayPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      <header className="relative pt-14 pb-10 text-center sm:pt-20">
        <p className="eyebrow">The lab</p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2rem] leading-[1.15] text-ink sm:text-[2.75rem]">
          Play
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-pretty font-sans text-sm leading-relaxed text-muted">
          The v8 sim (Lab + Mesh) is being ported into `lib/game/` system by
          system. This shell — layout, world switch, panels — lands first so
          the machine has somewhere to live.
        </p>
      </header>
      <section id="fleet" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Lab · Fleet</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Hiring console — six agent rows with authored devices, updating in
          place. See `docs/game/01_economy.md`.
        </div>
      </section>
      <section id="cluster" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Lab · Cluster</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Rent-the-GPUs hero with Founder's Toolkit survivor. See `docs/game/02_prestige.md`.
        </div>
      </section>
      <section id="train" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Lab · Train</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Version hero with capability picks. See `docs/game/02_prestige.md`.
        </div>
      </section>
      <section id="frontier" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Lab · Frontier rack</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Five breakthroughs, three slots, Ensemble links. See `docs/game/03_frontier.md`.
        </div>
      </section>
      <section id="mesh" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Mesh · Hosts</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Host console, epoch feed, and job queue. See `docs/game/05_mesh.md`.
        </div>
      </section>
      <section id="relics" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">Mesh · Relic vault</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 font-sans text-sm leading-relaxed text-muted">
          Eight relics with pity counter, silhouettes of the unfound. See `docs/game/05_mesh.md`.
        </div>
      </section>
    </main>
  );
}
