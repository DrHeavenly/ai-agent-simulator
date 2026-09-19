# Project checklist

**Open work only.** Completed items are removed rather than kept as history —
git holds the record, and the durable lesson from any finished item lives in
its authoritative doc (`docs/game/*`, `docs/design/*`, `notes.md`,
`AGENTS.md`), never here.

When completing or rejecting an item, **update its authoritative source first
and tick the box second** — a stale claim here reads as an instruction.

## v8 sim port (top priority first)

- [ ] `lib/game/` economy: fleet costs/gains/cascade/milestones + vitest
- [ ] `lib/game/` resets: Cluster (+Founder's Toolkit) / Train (+capabilities) / Emergence
- [ ] `lib/game/` Frontier: rack/fallback ids + Ensembles mult
- [ ] `lib/game/` Mesh: hosts/charters/epochs (+pity)/relics/schism/jobs (+priority)/trust
- [ ] `lib/game/` roadmap + benchmarks + v7→v8 additive migration
- [ ] `/play` panels: fleet rows, reset heroes, rack, epoch feed, job queue, vault, doctrines
- [ ] Playtest pacing table (spec.md); record date + method per beat

## Done (record — remove these lines once committed)

- [x] v8 theme: CONTEXT/spec/notes/plan rewritten, docs/game 01–07 re-authed
- [x] Rebalance in config/balance.yaml + palette device tables + schema check
- [x] Doctrine re-expressed (two voices, devices-not-emoji), library + shell re-themed
