# notes.md

Architecture and cost decisions agreed outside the code. Read this before
proposing tooling, API integrations, or billing changes.

## Cost constraint: free-only

Every service is free (free tier or open source), not "cheap". The game is
fully client-side: no server, no database, no paid APIs, no analytics that
cost money. When suggesting a tool, default to a free option and flag
explicitly if a paid one is being proposed.

## Stack decisions (2026-09-19)

- **Next.js 16 (App Router) + TypeScript strict + Tailwind v4** — the rezero
  app's stack, carried over whole: `package.json`, `tsconfig.json`,
  `next.config.ts`, `postcss.config.mjs` all mirror it. One face does prose,
  headings, labels, and interface (self-hosted by `next/font`, no runtime
  request).
- **Sim stays framework-free.** `lib/game/` is pure TypeScript with no React
  imports, so vitest can run it without a DOM. Components render; they never
  compute gains.
- **Big numbers stay `break_infinity.js`** until a measured reason to move.
  The legacy build vendored `break_infinity.min.js`; the rebuild takes the
  npm build of the same library so saves stay comparable.
- **Sound is WebAudio synth, no files.** The legacy blip/tick/chime lines
  carry over as synthesized oscillators through two gain stages (fixed low
  level + instant mute). No autoplay; first interaction creates the context.

## Lessons carried forward (with dates)

- **No innerHTML in hot paths** (legacy comment, pre-2026-07): DOM builds once
  per unlock and updates in place. Purchases never trigger structural
  rebuilds — the purchase-time blink/lag was root-caused to exactly this
  (2026-07-17: every buy path set a rebuild flag; fix was removing it from
  all buy paths, keeping it only for genuine unlocks/world switches).
- **Purchases update in place via refs** (2026-07-17). The only legitimate
  rebuild triggers are prestige relocks, AGI unlock body swaps, and
  import/hard-reset.
- **Tokenize availability latches** (2026-07-17): `tokenizeSeen` persists once
  `cashThisRun` first crosses the threshold; later prestiges must not hide it.
- **Chain purchases never spend volatile cash** (2026-07-17): OPUS-9 resets
  made live cash volatile, so the chain world prices in wCASH/Tokens only.
  Wrapping is the one-way bridge ritual.
- **Bounded catch-up** (2026-07-17): block mining caps real per-block rolls
  per tick (200); excess from time-skips settles as a lump sum + expected
  value, so offline/GHOST-accelerated ticks can't spin into runaway loops.

## Machine resources

Idle-game ticks are cheap; renders are the risk. One game loop
(`setInterval`-driven, 10 Hz sim), particles honor
`prefers-reduced-motion`, canvas is fixed-position and pointer-transparent.
No parallel heavy jobs; the serial-rendering posture from the video pipeline
applies to any future batch tooling, not to the game loop.

## Theme redesign (2026-09-19, v8)

Every prestige layer was reworked so the mechanics ARE the fantasy — you run
an AI startup, not a generic incremental with crypto taped on:

- **Cluster (was Compute):** you liquidate client revenue into GPU-hours.
  Signature mechanic: **Founder's Toolkit** — your priciest Lab upgrade
  survives each Cluster reset. Early build-crafting: which upgrade do you
  push before renting?
- **Train (was Models):** record cluster runs become training datasets.
  Signature mechanic: **capabilities** — each version grants a pick-1-of-2
  capability (Deep Reasoning vs. Wide Context, …) that stacks forever.
  Versions are builds, not just multipliers.
- **Emergence (was Singularity):** the model starts improving itself.
  Currency shards → **sparks**; shop → permanent research directions.
  Signature mechanic: **Ensembles** — Vulcan+Hermes and Mercury+Apollo pay ×2 ALL
  while racked together. The rack is a team, not a list.
- **Open the Mesh (was Tokenize):** you publish your weights to a
  decentralized inference mesh. Gateway, not a wipe. Tokens → **Inference
  (◈)**; Validators → **Hosts** (someone runs your weights); wCASH →
  **Staked** revenue; Smart Contracts → **Charters**; Blocks → **Epochs**;
  Artifacts → **Relics** (AI-lore: Genesis Weights, Dead API Key, Merge
  Conflict, /dev/null Coin…); Fork → **Schism** (governance doctrines, shown
  as cards); Mempool → **Job queue** (serve jobs, occasional priority 3×).
- **Trust (new):** lifetime Inference grants an automatic multiplier ladder
  — longevity pays without a purchase, distinct from charters.
- **Epoch pity (new):** the 24th dry epoch in a row always pays a relic.
- **Roadmap (was goal pill), Dispatch log (was swarm console), Epoch feed
  (was block feed).** Same monotonic/cosmetic contracts, lab names.

Rebalance levers moved with the renames: tier spacing ×~1.25, Cluster unlock
2.5e15 with gainExp 0.38 and +30%/point, Train unlock 25 with reqMult 14 and
curve 1.7, Mesh unlock stays 1e1000 (the marquee number). All targets in
spec.md are fresh empirical claims — re-measure after playtest.

## Design doctrine (2026-09-19, v8)

Rezero's principles re-expressed for a console, not forked: achromatic
surfaces and hairline rows carry over; the type system splits into two
voices — the Lab journal (serif, titles/descriptions) and the machine (mono,
numbers/feeds/buttons) — because a game has two jobs where a reader has one.
Artwork is authored vector devices per agent/model/relic (ours to ship, no
emoji): the fleet, the Frontier five, and the eight relics each get a
distinct seeded figure, the way arcs got sigils.
