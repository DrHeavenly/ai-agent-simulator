import Decimal from "break_infinity.js";
import {
  UPGRADES, CLUSTER, TRAIN, EMERGENCE, ACHIEVEMENT_BONUS, FRONTIER,
  HOSTS, CHARTERS, SCHISM_PAIRS, TRUST_PER_LOG10, TRUST_CAP,
} from "./config.generated";
import type { GameState } from "./types";

/* Every multiplier, separated for the transparency lines. Pure functions of
   (state) — components render, never compute. */

export function benchmarkCount(s: GameState): number {
  return Object.keys(s.benchmarks).length;
}

export function benchmarkMult(s: GameState): number {
  const per = s.emergence.research.achpower ? 0.05 : ACHIEVEMENT_BONUS;
  return Math.pow(1 + per, benchmarkCount(s));
}

export function versionMult(s: GameState): Decimal {
  const per = s.emergence.research.modelboost ? 9 : TRAIN.bonusPerLevel;
  return new Decimal(per).pow(s.train.level);
}

export function emergenceMult(s: GameState): Decimal {
  return s.emergence.research.timewarp ? new Decimal(3).pow(s.emergences) : new Decimal(1);
}

export function computeMult(s: GameState): Decimal {
  const e = s.compute.cycleEarned;
  const eff = e.lte(300) ? e : e.minus(300).pow(0.45).plus(300);
  return new Decimal(1).plus(eff.times(CLUSTER.bonusPerPoint));
}

export function upgradeAllMult(s: GameState): number {
  let m = 1;
  for (const u of UPGRADES) if (s.labUpgrades[u.id] && u.mult.all) m *= u.mult.all;
  if (s.compute.shop.boost) m *= 5;
  return m;
}

export function capabilityClusterGainMult(s: GameState): number {
  let m = 1;
  for (const c of s.train.capabilities) if (c === "deepReasoning") m *= 1.25;
  return m;
}

export function capabilityFleetCostMult(s: GameState): number {
  let m = 1;
  for (const c of s.train.capabilities) if (c === "wideContext") m *= 0.85;
  return m;
}

export function capabilityDispatchMult(s: GameState): number {
  let m = 1;
  for (const c of s.train.capabilities) if (c === "toolformer") m *= 3;
  return m;
}

export function milestoneMult(s: GameState): number {
  let m = 2;
  for (const c of s.train.capabilities) if (c === "distillation") m += 0.5;
  return m;
}

export function clusterBonusPoints(s: GameState): number {
  let extra = 0;
  for (const c of s.train.capabilities) if (c === "sparseMoe") extra += 0.1;
  return extra;
}

export function benchmarkBonusPoints(s: GameState): number {
  let extra = 0;
  for (const c of s.train.capabilities) if (c === "rlhf") extra += 0.01;
  return extra;
}

export function globalMult(s: GameState): Decimal {
  return new Decimal(upgradeAllMult(s))
    .times(computeMult(s))
    .times(versionMult(s))
    .times(benchmarkMult(s))
    .times(emergenceMult(s))
    .times(ensembleMult(s));
}

export function agentMult(s: GameState, i: number): Decimal {
  let m = new Decimal(milestoneMult(s)).pow(Math.floor(s.fleet[i].purchased / 25));
  for (const u of UPGRADES) if (s.labUpgrades[u.id] && u.mult["tier" + i]) m = m.times(u.mult["tier" + i]);
  return m;
}

export function dispatchShare(s: GameState): number {
  let share = 0.005;
  for (const u of UPGRADES) if (s.labUpgrades[u.id] && u.mult.clickRate) share += u.mult.clickRate;
  return share;
}

export function dispatchFlat(s: GameState): number {
  let p = 1;
  for (const u of UPGRADES) if (s.labUpgrades[u.id] && u.mult.click) p *= u.mult.click;
  return p * benchmarkMult(s) * capabilityDispatchMult(s);
}

export function isRacked(s: GameState, id: string): boolean {
  return s.frontier.racked.includes(id);
}

export function ensembleMult(s: GameState): Decimal {
  let m = new Decimal(1);
  for (const e of FRONTIER.ensembles) {
    if (e.ids.every((id) => isRacked(s, id))) m = m.times(e.mult);
  }
  return m;
}

// every owned Charter AND every chosen Schism doctrine, one aggregation path
export function activeMultSources(s: GameState): Record<string, number>[] {
  const sources: Record<string, number>[] = [];
  for (const c of CHARTERS) if (s.mesh.charters[c.id]) sources.push(c.mult);
  for (const pair of SCHISM_PAIRS)
    for (const r of pair) for (const picked of s.mesh.doctrines) if (picked === r.id) sources.push(r.mult);
  return sources;
}

export function sumMult(s: GameState, key: string): Decimal {
  let m = new Decimal(1);
  for (const src of activeMultSources(s)) if (src[key]) m = m.times(src[key]);
  return m;
}

export function hostCostReductionMult(s: GameState): Decimal {
  let r = new Decimal(1);
  for (const src of activeMultSources(s)) if (src.costReduction) r = r.times(1 - src.costReduction);
  return r;
}

export function charterPriceReductionMult(s: GameState): Decimal {
  let r = new Decimal(1);
  for (const src of activeMultSources(s)) if (src.contractCostReduction) r = r.times(1 - src.contractCostReduction);
  return r;
}

export function hostAllMult(s: GameState): Decimal {
  return sumMult(s, "allValidators");
}

export function inferenceCrossMult(s: GameState): Decimal {
  let m = sumMult(s, "tokenAll");
  if (isRacked(s, "apollo")) m = m.times(25);
  return m;
}

export function revenueCrossMult(s: GameState): Decimal {
  return sumMult(s, "cashCross");
}

export function relicMult(s: GameState, kind: string): Decimal {
  let m = new Decimal(1);
  for (const r of [{ id: "x", list: [] }]) void r;
  return m;
}

export function trustMult(s: GameState): Decimal {
  if (s.mesh.lifetimeInference.lte(0)) return new Decimal(1);
  const m = 1 + TRUST_PER_LOG10 * (s.mesh.lifetimeInference.plus(1).log10());
  return new Decimal(Math.min(TRUST_CAP, m));
}

// Mercury: ALL revenue ^1.05 then x1e6 — on the rate, so no tick-size drift
export function mercuryBoost(s: GameState, rate: Decimal): Decimal {
  return isRacked(s, "mercury") ? rate.pow(1.05).times(1e6) : rate;
}

// BlackHole: ALL income ^0.5 — the single choke point
export function blackholeTax(s: GameState, x: Decimal): Decimal {
  return isRacked(s, "blackhole") ? x.pow(0.5) : x;
}

// Hermes: dt x(4 * 2^emergences), capped 1024
export function hermesSpeedFactor(s: GameState): number {
  return Math.min(1024, 4 * Math.pow(2, s.emergences));
}

export { HOSTS };
