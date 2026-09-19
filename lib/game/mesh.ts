import Decimal from "break_infinity.js";
import {
  HOSTS, CHARTERS, RELICS, SCHISM_MILESTONES, SCHISM_PAIRS,
  NODE_RUNNER_TOKEN_RATE, HOST_CASCADE_RATE, EPOCH_BASE_INTERVAL,
  EPOCH_MIN_INTERVAL, EPOCH_SHRINK_PER_LOG10, EPOCH_PITY, RELIC_DROP_CHANCE,
  JOB_CAP, JOB_GEN_SECS, JOB_BURST_SECS, JOB_PRIORITY_CHANCE, JOB_PRIORITY_MULT,
} from "./config.generated";
import {
  hostAllMult, inferenceCrossMult, hostCostReductionMult, charterPriceReductionMult,
  sumMult, trustMult,
} from "./multipliers";
import { inferencePerSecond, earnInference } from "./economy";
import type { GameState } from "./types";

/* The Mesh: hosts, charters, epochs (+pity), relics, schisms, jobs (+priority), trust. */

export function hostWalletIsInference(i: number): boolean {
  return HOSTS[i].currency === "token";
}

export function hostGateMet(s: GameState, i: number): boolean {
  const gate = HOSTS[i].lifetimeTokensGate;
  return gate == null || s.mesh.lifetimeInference.gte(gate);
}

/** per-unit output line for the transparency row: tier 0 serves inference,
    upper tiers feed the host below at the cascade rate. */
export function hostOutputLine(s: GameState, i: number): string {
  void s;
  if (i === 0) return "1 unit serves inference";
  return "1 unit feeds below";
}

export function hostCost(s: GameState, i: number, purchased: number): Decimal {
  const v = HOSTS[i];
  return new Decimal(v.baseCost).times(new Decimal(v.costMult).pow(purchased)).times(hostCostReductionMult(s));
}

export function hostCostN(s: GameState, i: number, purchased: number, n: number): Decimal {
  let total = new Decimal(0);
  for (let k = 0; k < n; k++) total = total.plus(hostCost(s, i, purchased + k));
  return total;
}

export function hostMaxAffordable(s: GameState, i: number): number {
  if (!hostGateMet(s, i)) return 0;
  const rec = s.mesh.hosts[i];
  const wallet = hostWalletIsInference(i) ? s.mesh.inference : s.mesh.staked;
  let n = 0;
  let spend = new Decimal(0);
  while (n < 5000) {
    const c = hostCost(s, i, rec.purchased + n);
    if (spend.plus(c).gt(wallet)) break;
    spend = spend.plus(c);
    n++;
  }
  return n;
}

export function buyHost(s: GameState, i: number, amount: number | "max"): boolean {
  if (!hostGateMet(s, i)) return false;
  const rec = s.mesh.hosts[i];
  const n = amount === "max" ? hostMaxAffordable(s, i) : amount;
  if (n <= 0) return false;
  const cost = hostCostN(s, i, rec.purchased, n);
  if (hostWalletIsInference(i)) {
    if (cost.gt(s.mesh.inference)) return false;
    s.mesh.inference = s.mesh.inference.minus(cost);
  } else {
    if (cost.gt(s.mesh.staked)) return false;
    s.mesh.staked = s.mesh.staked.minus(cost);
  }
  rec.purchased += n;
  rec.deployed = rec.deployed.plus(n);
  return true;
}

export function charterGateMet(s: GameState, id: string): boolean {
  const c = CHARTERS.find((x) => x.id === id);
  return !!c && (c.lifetimeTokensGate == null || s.mesh.lifetimeInference.gte(c.lifetimeTokensGate));
}

export function charterCost(s: GameState, id: string): Decimal {
  const c = CHARTERS.find((x) => x.id === id);
  if (!c) return new Decimal(0);
  return new Decimal(c.cost).times(charterPriceReductionMult(s));
}

export function buyCharter(s: GameState, id: string): boolean {
  const c = CHARTERS.find((x) => x.id === id);
  if (!c || s.mesh.charters[id] || !charterGateMet(s, id)) return false;
  const cost = charterCost(s, id);
  if (s.mesh.inference.lt(cost)) return false;
  s.mesh.inference = s.mesh.inference.minus(cost);
  s.mesh.charters[id] = true;
  return true;
}

export function totalHostsDeployed(s: GameState): Decimal {
  return s.mesh.hosts.reduce((sum, h) => sum.plus(h.deployed), new Decimal(0));
}

export function epochInterval(s: GameState): number {
  const total = totalHostsDeployed(s);
  const shrink = total.gt(0) ? total.plus(1).log10() * EPOCH_SHRINK_PER_LOG10 : 0;
  const raw = EPOCH_BASE_INTERVAL - shrink;
  const speed = sumMult(s, "blockSpeed").toNumber();
  return Math.max(EPOCH_MIN_INTERVAL, raw) / speed;
}

export function relicDropChance(s: GameState): number {
  return RELIC_DROP_CHANCE * sumMult(s, "artifactChance").toNumber();
}

export function undiscoveredRelics(s: GameState): string[] {
  return RELICS.filter((r) => !s.mesh.relics[r.id]).map((r) => r.id);
}

export function grantRandomRelic(s: GameState, rand: () => number = Math.random): string | null {
  const open = undiscoveredRelics(s);
  if (!open.length) return null;
  const pick = open[Math.floor(rand() * open.length)];
  s.mesh.relics[pick] = true;
  return pick;
}

export function settleEpoch(s: GameState, reward: Decimal, rand: () => number = Math.random): string | null {
  earnInference(s, reward);
  s.mesh.epochsSettled += 1;
  s.mesh.dryEpochs += 1;
  let relic: string | null = null;
  if (s.mesh.dryEpochs >= EPOCH_PITY) {
    relic = grantRandomRelic(s, rand);
    if (relic) s.mesh.dryEpochs = 0;
  } else if (rand() < relicDropChance(s)) {
    relic = grantRandomRelic(s, rand);
    if (relic) s.mesh.dryEpochs = 0;
  }
  return relic;
}

export function epochRewardPreview(s: GameState): Decimal {
  return inferencePerSecond(s).times(epochInterval(s)).times(sumMult(s, "blockReward"));
}

export function tickEpochs(s: GameState, dt: number, rand: () => number = Math.random): void {
  if (!s.mesh.open) return;
  const interval = epochInterval(s);
  s.mesh.epochTimer += dt;
  const n = Math.floor(s.mesh.epochTimer / interval);
  if (n <= 0) return;
  s.mesh.epochTimer -= n * interval;
  const reward = epochRewardPreview(s);
  const direct = Math.min(n, 200);
  for (let i = 0; i < direct; i++) settleEpoch(s, reward, rand);
  const excess = n - direct;
  if (excess > 0) {
    earnInference(s, reward.times(excess));
    s.mesh.epochsSettled += excess;
    s.mesh.dryEpochs += excess;
    const expected = excess * relicDropChance(s);
    let grants = Math.floor(expected);
    if (rand() < expected - grants) grants++;
    for (let i = 0; i < grants; i++) grantRandomRelic(s, rand);
    if (s.mesh.dryEpochs >= EPOCH_PITY && undiscoveredRelics(s).length) {
      grantRandomRelic(s, rand);
      s.mesh.dryEpochs = 0;
    }
  }
}

export function schismRequirement(s: GameState): Decimal {
  const idx = Math.min(s.mesh.schisms, SCHISM_MILESTONES.length - 1);
  return new Decimal(SCHISM_MILESTONES[idx]);
}

export function canSchism(s: GameState): boolean {
  return s.mesh.lifetimeInference.gte(schismRequirement(s));
}

export function currentSchismPair(s: GameState): { id: string; name: string; desc: string; mult: Record<string, number> }[] {
  return SCHISM_PAIRS[s.mesh.schisms % SCHISM_PAIRS.length];
}

export function doSchism(s: GameState, doctrineId: string): boolean {
  if (!canSchism(s)) return false;
  const pair = currentSchismPair(s);
  if (!pair.some((r) => r.id === doctrineId)) return false;
  s.mesh.doctrines.push(doctrineId);
  s.mesh.schisms += 1;
  s.mesh.hosts = HOSTS.map(() => ({ deployed: new Decimal(0), purchased: 0 }));
  s.mesh.hosts[0].deployed = new Decimal(1);
  s.mesh.hosts[0].purchased = 1;
  s.mesh.charters = {};
  s.mesh.epochTimer = 0;
  s.mesh.jobs = [];
  s.mesh.jobTimer = 0;
  return true;
}

export function tickJobs(s: GameState, dt: number, rand: () => number = Math.random): void {
  if (!s.mesh.open) return;
  s.mesh.jobTimer += dt;
  while (s.mesh.jobTimer >= JOB_GEN_SECS) {
    s.mesh.jobTimer -= JOB_GEN_SECS;
    if (s.mesh.jobs.length < JOB_CAP) {
      s.mesh.jobs.push({ id: s.mesh.jobNextId++, priority: rand() < JOB_PRIORITY_CHANCE });
    }
  }
}

export function jobBurstReward(s: GameState, priority: boolean): Decimal {
  const base = inferencePerSecond(s).times(JOB_BURST_SECS);
  return priority ? base.times(JOB_PRIORITY_MULT) : base;
}

export function serveJob(s: GameState, id: number): boolean {
  const i = s.mesh.jobs.findIndex((j) => j.id === id);
  if (i === -1) return false;
  const [job] = s.mesh.jobs.splice(i, 1);
  earnInference(s, jobBurstReward(s, job.priority));
  return true;
}

export function stakeRevenue(s: GameState): boolean {
  if (s.revenue.lte(0)) return false;
  s.mesh.staked = s.mesh.staked.plus(s.revenue);
  s.revenue = new Decimal(0);
  return true;
}

void NODE_RUNNER_TOKEN_RATE;
void HOST_CASCADE_RATE;
