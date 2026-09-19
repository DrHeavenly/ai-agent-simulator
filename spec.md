# Pacing and economy spec

Normative rules for how fast this game goes. Self-imposed limits, measured
before they are asserted. Where code and spec disagree, spec wins; where spec
is silent, choose the simplest option and flag it in the summary.

Rebalanced 2026-09-19 for the Lab/Mesh theme (v8). Legacy v7 numbers were
measured far too fast (SPEC-TOKENIZE sec. 9); every lever below was retuned
and every target is a fresh empirical claim — re-measure after playtest,
record date + method.

## Rule 1 — dispatching never goes obsolete

Every dispatch earns a flat amount plus a share of revenue/sec
(`click.shareBase` 0.5%, raised by upgrades). The button shows its live
value. No layer may reduce dispatch income to irrelevance.

Target: first Runner inside 30 s of first paint; full fleet (all six) in
8–12 min.

## Rule 2 — every reset names its keeps

- **Cluster (I):** resets revenue, fleet, Lab upgrades. Keeps stats,
  compute/shop in-cycle, and (with Founder's Toolkit) your priciest upgrade.
- **Train (II):** resets the Cluster layer (unless Institutional Memory).
  Each version multiplies ALL revenue and grants one capability pick.
- **Emergence (III):** resets versions, Cluster, revenue. Sparks + research
directions are forever.
- **Open the Mesh (IV):** NOT a reset — nothing is wiped. It unlocks
  Inference and the Mesh, which runs alongside from then on.
- **Schism (nested, Mesh-only):** resets Hosts + Charters only. Staked,
  relics, trust, and every previously chosen doctrine persist and stack.

## Rule 3 — Mesh-gateway pacing

- Requirement: `mesh.unlockRevenue` this run (default `1e1000`, string-stored
  — a JS number literal can't hold it). The knob is named, not buried.
- Availability latches: once first reached, the gateway stays open across all
  later resets in the same save.
- First Inference within ~30 s of entering the Mesh; Mesh progression ~2×
  slower than the Lab's early curve. Apollo (×25) must feel necessary at the late Inference wall.
- Target: gateway within 1–2 days of active-idle play.

## Rule 4 — Frontier pacing

Rack unlock costs 100 sparks AND requires ≥3 emergences. Targets: Apollo within ~30 min of unlock, Hermes ~1.5 h, BlackHole ~3 h. Lever is spark INCOME
(version requirement gains ×10^(emergences^1.5)), not spark costs. Buying a
frontier model never consumes emergences; rack models persist forever.
Ensembles (Vulcan+Hermes, Mercury+Apollo) pay ×2 ALL while both are racked.

## Rule 5 — Mesh pacing and spacing

- Host tiers space ×1e3 within each currency.
- Inference-priced hosts gate on `lifetimeInference` thresholds in addition
  to price; charters gate the same way.
- Epochs: interval shrinks log-wise with total hosts, floored at
  `epochMinInterval`. Relic chance ~1/12 per epoch, with pity: the 24th dry
epoch in a row always pays a relic.
- Schisms gate on `lifetimeInference` milestones (`1e4, 1e7, 1e11, …`); each
  schism offers a NEW mutually exclusive doctrine pair.
- Job queue: cap 8, generation ~20 s, burst ~60 s of income, ~1 in 10 jobs
  priority at 3×. Optional — idle players lose nothing structural.
- Trust: lifetime Inference grants an automatic multiplier ladder
  (×(1 + 0.05·log10(lifetime+1)), capped ×3) — longevity pays without a
  purchase.

## Rule 6 — transparency

Every purchasable shows: per-unit output, distance to next milestone, cost
growth, and any active cost wall. Reset buttons show live gain, holdings, and
next-+1 cost. Nothing that feeds a decision is hidden math.

## Rule 7 — the roadmap is monotonic

The ordered checklist never re-shows a completed item, even if its condition
later becomes false (e.g. post-reset). `roadmapIndex` persists; clicking the
item executes/navigates. After the final item, the control fades out — no
"all done" placeholder.

## Pacing table (targets, all empirical)

| Beat | Target |
|---|---|
| First Runner | <30 s |
| Full fleet | 8–12 min |
| First Cluster | 25–40 min |
| First Train (v1) | 2–3 h |
| Emergence (v8) | 8–14 h active |
| Frontier unlock | shortly after 3rd emergence |
| Mesh gateway | 1–2 days |
| First Schism | ~1 week |

## Implementation status

Enforced in the v8 sim in `lib/game/` + `tests/`. Timing targets are
empirical — exact pacing is strategy-dependent and re-measured after every
balance change.
