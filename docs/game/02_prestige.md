# 02 — Resets (Cluster / Train / Emergence)

Three reset layers, each naming its keeps. A reset is a RECORD only if its
gain is ≥2× everything earned before it this cycle — record cluster runs
become the datasets that gate training.

## Cluster (layer I) — rent the GPUs

You liquidate the client business into GPU-hours.

- Unlock: `revenueThisRun ≥ cluster.unlockRevenue` (2.5e15 — later and
  slower than legacy's 1e15, with gainExp 0.38 instead of 0.42).
- Gain: `floor((revenueThisRun/unlock)^gainExp)`, cycle-diminished by
  `sqrt(1 + cycleEarned/150)`.
- Bonus: +30% ALL per compute earned this cycle (linear to 300, then ^0.45 —
  the softcap stops the cluster↔revenue loop self-accelerating through the
  Train layer).
- Resets: revenue, fleet, Lab upgrades. Keeps: stats, compute/shop in-cycle.
- Shop (reset on Train unless Institutional Memory): autobuy Runner–Coder,
  autobuy all, Overclock, autobuy upgrades, Seed Funding.
- **Signature: Founder's Toolkit.** Your single priciest Lab upgrade survives
  every Cluster reset. Early build-crafting: which upgrade do you push before
  renting? The reset keeps one scar of the run it wiped.

## Train (layer II) — ship the model

Record cluster runs become training data; each version ships a new model.

- Requires a RECORD cluster run: `bestGain ≥ 25 × 14^(level^1.7)`, further
  ×10^(emergences^1.5) — the pacing lever that spaces out spark income.
- Each version multiplies ALL revenue ×6 (×9 with Scaling Laws) and grants
  one **capability pick**: a choice of 1 of 2 permanent model traits that
  stacks forever across versions:
  - v1: Deep Reasoning (compute gain +25%) vs. Wide Context (fleet costs −15%)
  - v2: Toolformer (dispatch value ×3) vs. Distillation (milestone mult 2→2.5)
  - v3: Sparse MoE (cluster bonus +10pp) vs. RLHF Polish (achievement bonus +1pp each)
  - v4+: the three pairs cycle; duplicates stack.
- Versions are builds with accumulating character — not just bigger numbers.
- Resets the Cluster layer.

## Emergence (layer III) — the model improves itself

- Requires model v8. Sparks = (level − 7)².
- Resets versions, Cluster, revenue. Sparks + research directions are
  forever: Institutional Memory, Benchmark Fame, Warm Boot, Scaling Laws,
  Inference Speedup (×3 ALL per Emergence, stacks).
- **Signature: Ensembles.** Vulcan+Hermes and Mercury+Apollo each pay ×2 ALL
  while both are racked together. The Frontier rack is a team with chemistry,
  not a list of stat sticks.
