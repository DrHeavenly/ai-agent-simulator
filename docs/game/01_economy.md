# 01 — Economy (the Lab)

The Lab's rules. All numbers live in `config/balance.yaml`; this file says
what they mean.

## The fleet

Six agents, Runner → Swarm. Each tier trains the one below at
`cascade.rate`/sec per unit; the Runner works client contracts for revenue
directly. Every unit tracks `purchased` (lifetime — milestones count this)
vs. `deployed` (working now).

| Agent | Fantasy | Cost curve |
|---|---|---|
| Runner | triages support tickets | 10, ×1.16 |
| Copywriter | drafts the Runners' replies | 600, ×1.19 |
| Coder | ships the Copywriters' tooling | 4e4, ×1.22 |
| Researcher | finds the Coders' techniques | 4e6, ×1.25 |
| Manager | recruits Researchers | 4e8, ×1.28 |
| Swarm | self-replicating Managers | 4e10, ×1.31 |

Spacing is ~×1.25 wider than the legacy build — the fleet should feel like
six distinct hires, not one slider. Target: first Runner <30 s, full fleet
8–12 min.

## Costs

`baseCost × costMult^purchased`, plus progressive scaling past
`costScaling.softStart` (wall at 130, ×1.012^(extra^1.5)). Without the wall,
in-run exponential growth collapses every late-game requirement into minutes.

## Milestones

Every `milestone.per` purchased of an agent: that agent ×`milestone.mult`.
Milestone crossings pulse the row and wake the dispatch log.

## Lab upgrades

One-time purchases (reset on Cluster): `all` multipliers stack
multiplicatively; `prompt`/`viral` feed the dispatch formula. Each has a lab
story — GPUs, a prompt library, an API business, a viral demo, orbital
compute — because the shop is the company's history.

## Dispatching

`dispatchPower = dispatchFlat + revenuePerSecond × dispatchShare`. Flat comes
from `click.base` × prompt upgrades × achievement mult; share starts at
`click.shareBase` (0.5%) and grows. Dispatching never goes obsolete by rule
(spec.md rule 1) — the share term guarantees it. The button is DISPATCH
PROMPT and shows its live value.

## Transparency lines

Every fleet row shows: per-unit output/sec, count to next milestone, cost
growth, and whether the cost wall is active. The stats drawer shows every
factor of the global multiplier, separated.
