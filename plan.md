# plan.md — what this rebuild is for

Started 2026-09-19. The flat vanilla build (`index.html` + `game.js` +
`style.css`, plus an untracked `game 2.js` fork) carried a good game in a
shape that couldn't carry it forward — and a generic incremental with crypto
taped on, not an AI-agent fantasy.

Nothing here is decided until it lands in an authoritative doc (`AGENTS.md`,
`docs/game/*`, `docs/design/*`, `notes.md`, `spec.md`, `config/*`) and the
stale copy is deleted from here.

## v8 theme redesign (done 2026-09-19)

Every prestige layer reworked so the mechanics ARE the fantasy:

- Cluster (was Compute): liquidate revenue into GPU-hours. NEW: Founder's
  Toolkit — priciest Lab upgrade survives each reset.
- Train (was Models): record runs become datasets. NEW: capability picks —
  each version grants 1-of-2 permanent traits (3 pairs cycling).
- Emergence (was Singularity): shards → sparks. NEW: Ensembles — Vulcan+Hermes and Mercury+Apollo pay ×2 ALL while racked together.
- Open the Mesh (was Tokenize): publish weights to an inference mesh.
  Tokens→Inference (◈), Validators→Hosts, wCASH→Staked, Contracts→Charters,
  Blocks→Epochs, Artifacts→Relics, Fork→Schism (doctrine cards), Mempool→Job
  queue (priority jobs 3×). NEW: Trust ladder + epoch pity (24).
- Roadmap (was goal pill), dispatch log (was swarm console), DISPATCH PROMPT.
- Rebalance: fleet spacing ×~1.25, Cluster 2.5e15/0.38/+30%, Train 25/14/1.7,
  Mesh unlock stays 1e1000. All spec targets are fresh empirical claims.
- Design: rezero principles re-expressed — two type voices (journal/machine),
  authored vector devices replacing all emoji, Lab-vs-Mesh theming.

## What carries over unchanged

Cascade math, milestone rule, cost-wall shape, record-run gating, own-vs-run
rack strategy (3 of 5), gateway-not-wipe, one-way wrap ritual, monotonic
roadmap, transparency lines, in-place purchase updates, bounded catch-up.

## What changes next

1. **Sim** (`lib/game/`): port system by system from the archive — economy →
   cluster/train/emergence → frontier (+ensembles) → mesh (+trust/pity) →
   roadmap/benchmarks → saves (v7→v8 additive migration), each with vitest.
   Legacy `id` fields are save keys and NEVER rename; display layer is new.
2. **Shell** (`/play`): fleet rows with devices, reset heroes with signature
   mechanics visible, frontier rack with ensemble links, mesh panels with
   epoch feed + job queue + relic vault + doctrine cards.
3. **Playtest**: pacing table in spec.md, record date + method per beat.

## Open decisions (unchanged)

1. Decimal library: keep `break_infinity.js` until a measured reason to move.
2. Save compat: additive v7→v8 — old saves keep everything, ids stable.
3. Offline progress: bounded catch-up, 8h cap.
4. Sound: WebAudio synth + epoch thump; no files, no autoplay.
