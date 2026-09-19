# 05 — The Mesh (inference world)

Aesthetic: machine ledger — same plate framework, verdigris accent,
mono-first type (the machine's voice), grid overlay, square radii. Different
mood, same design system — recognizably the same game.

## Currencies

- **Inference** (◈-prefixed, Decimal): earned ONLY from Hosts. No dispatching
  anywhere in this world — fully idle by design.
- **Staked** (Decimal, never reset by anything): the one-way listing ritual
  turns current revenue into Staked at the moment you choose. All Mesh
  purchases price in Staked or Inference — never volatile revenue.

## Hosts

Five tiers, Home Server → Hyperscaler, tier k feeding tier k−1, tier 0
serving Inference. Someone out there is running your weights. Spacing ×1e3
within each currency. Inference-priced tiers gate on `lifetimeInference` in
addition to price. First Inference within ~30 s; Mesh curve ~2× slower than
the Lab's early game.

## Charters

Six one-time governance upgrades: host multipliers, Fee Reform (costs −30%),
crossovers both directions (Open Weights → revenue, Inference Subsidy →
Inference). Each gates on a `lifetimeInference` milestone in addition to
price. Charters and schism doctrines share one multiplier-aggregation path.

## Epochs

Every `epochInterval()` seconds an epoch settles: interval shrinks log-wise
with total hosts, floored at `epochMinInterval`. Each epoch pays an Inference
burst (rate × interval) on top of the trickle, with relic chance ~1/12 — and
a pity counter: the 24th dry epoch in a row ALWAYS pays a relic. Bounded
rolls per tick (200); excess settles as lump sum + expected value.

## Relics

Eight permanent pieces of Mesh history (×1.5–×3 Inference or Staked
efficiency): Genesis Weights, Dead API Key, 51% Badge, Cold Storage Seed,
Consensus Relic, Merge Conflict, Whale Ledger, /dev/null Coin. Never reset —
not even by a schism. The vault shows silhouettes of unfound ones.

## Schism

Nested Mesh reset: resets Hosts + Charters (NOT Staked, NOT relics, NOT
trust) for a schism. Requirement is a `lifetimeInference` milestone; each
schism offers a NEW mutually exclusive doctrine pair (Open Weights vs.
Closed Lab, …), and the pick stacks with all prior picks — shown as doctrine
cards. The choice IS the reward — no farmable schism currency.

## Trust (new)

Lifetime Inference grants an automatic multiplier ladder:
×(1 + 0.05·log10(lifetime+1)), capped ×3. Longevity pays without a
purchase — distinct from charters, visible in the transparency lines.

## Job queue

Optional active play: pending inference jobs accumulate (cap 8, ~20 s each —
~1 in 10 priority at 3×); serving one pays ~60 s of income instantly. Idle
players lose nothing structural. This is the Mesh's dispatch-log equivalent,
not a copy.
