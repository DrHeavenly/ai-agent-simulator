import Decimal from "break_infinity.js";
import {
  TIERS, UPGRADES, COST_SOFT_START, COST_FACTOR, COST_EXP, CASCADE_RATE,
  NODE_RUNNER_TOKEN_RATE, HOST_CASCADE_RATE, HOSTS,
} from "./config.generated";
import {
  globalMult, agentMult, dispatchShare, dispatchFlat, hostAllMult,
  inferenceCrossMult, revenueCrossMult, mercuryBoost, capabilityFleetCostMult,
  blackholeTax, trustMult,
} from "./multipliers";
import type { GameState } from "./types";

/* The Lab economy + the Mesh trickle. Pure functions of (state). */

export function revenuePerSecond(s: GameState): Decimal {
  const raw = s.fleet[0].deployed.times(agentMult(s, 0)).times(globalMult(s)).times(revenueCrossMult(s));
  return mercuryBoost(s, raw);
}

export function inferencePerSecond(s: GameState): Decimal {
  if (!s.mesh.open) return new Decimal(0);
  const deployed = s.mesh.hosts[0].deployed;
  const rate = deployed.times(hostAllMult(s)).times(NODE_RUNNER_TOKEN_RATE);
  return rate.times(inferenceCrossMult(s)).times(trustMult(s));
}

export function dispatchPower(s: GameState): Decimal {
  return new Decimal(dispatchFlat(s)).plus(revenuePerSecond(s).times(dispatchShare(s)));
}

export function agentCost(i: number, purchased: number, s: GameState): Decimal {
  const t = TIERS[i];
  const extra = Math.max(0, purchased - COST_SOFT_START);
  const scale = new Decimal(COST_FACTOR).pow(Math.pow(extra, COST_EXP));
  return new Decimal(t.baseCost)
    .times(new Decimal(t.costMult).pow(purchased))
    .times(scale)
    .times(capabilityFleetCostMult(s));
}

export function agentCostN(s: GameState, i: number, purchased: number, n: number): Decimal {
  let total = new Decimal(0);
  for (let k = 0; k < n; k++) total = total.plus(agentCost(i, purchased + k, s));
  return total;
}

export function agentMaxAffordable(s: GameState, i: number): number {
  const rec = s.fleet[i];
  let n = 0;
  let spend = new Decimal(0);
  while (n < 5000) {
    const c = agentCost(i, rec.purchased + n, s);
    if (spend.plus(c).gt(s.revenue)) break;
    spend = spend.plus(c);
    n++;
  }
  return n;
}

export function buyAgent(s: GameState, i: number, amount: number | "max"): boolean {
  const rec = s.fleet[i];
  const n = amount === "max" ? agentMaxAffordable(s, i) : amount;
  if (n <= 0) return false;
  const cost = agentCostN(s, i, rec.purchased, n);
  if (cost.gt(s.revenue)) return false;
  s.revenue = s.revenue.minus(cost);
  rec.purchased += n;
  rec.deployed = rec.deployed.plus(n);
  return true;
}

export function buyLabUpgrade(s: GameState, id: string): boolean {
  const u = UPGRADES.find((x) => x.id === id);
  if (!u || s.labUpgrades[id] || s.revenue.lt(u.cost)) return false;
  s.revenue = s.revenue.minus(u.cost);
  s.labUpgrades[id] = true;
  return true;
}

export function dispatch(s: GameState): Decimal {
  const gain = dispatchPower(s);
  const applied = blackholeTax(s, gain);
  s.revenue = s.revenue.plus(applied);
  s.lifetimeRevenue = s.lifetimeRevenue.plus(applied);
  s.revenueThisRun = s.revenueThisRun.plus(applied);
  s.totalDispatches += 1;
  s.dispatchesThisRun += 1;
  return applied;
}

export function earnRevenue(s: GameState, x: Decimal): Decimal {
  const applied = blackholeTax(s, x);
  s.revenue = s.revenue.plus(applied);
  s.lifetimeRevenue = s.lifetimeRevenue.plus(applied);
  s.revenueThisRun = s.revenueThisRun.plus(applied);
  return applied;
}

export function earnInference(s: GameState, x: Decimal): Decimal {
  const applied = blackholeTax(s, x);
  s.mesh.inference = s.mesh.inference.plus(applied);
  s.mesh.lifetimeInference = s.mesh.lifetimeInference.plus(applied);
  return applied;
}

export function hostWalletIsInference(i: number): boolean {
  return HOSTS[i].currency === "token";
}

export function hostGateMet(s: GameState, i: number): boolean {
  const gate = HOSTS[i].lifetimeTokensGate;
  return gate == null || s.mesh.lifetimeInference.gte(gate);
}

export function hostCostUnused(s: GameState, i: number, purchased: number): Decimal {
  void s;
  void HOSTS[i];
  void purchased;
  return new Decimal(0);
}

void Decimal;

void CASCADE_RATE;
void HOST_CASCADE_RATE;
