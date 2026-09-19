import Decimal from "break_infinity.js";
import { CLUSTER, TRAIN, EMERGENCE, UPGRADES, MESH_UNLOCK_REVENUE, HOSTS } from "./config.generated";
import { freshState } from "./state";
import { capabilityClusterGainMult, isRacked } from "./multipliers";
import type { GameState } from "./types";

/* Cluster / Train / Emergence / Mesh gateway. Each names its keeps. */

export function clusterGain(s: GameState): Decimal {
  if (s.revenueThisRun.lt(CLUSTER.unlockRevenue)) return new Decimal(0);
  const raw = s.revenueThisRun.div(CLUSTER.unlockRevenue).pow(CLUSTER.gainExp);
  const dim = new Decimal(1).plus(s.compute.cycleEarned.div(150)).sqrt();
  return Decimal.max(1, raw.div(dim).floor());
}

/** revenue needed this run for the next +1 compute (at current cycle
    earnings). gain is floored, so treat as ≥. */
export function clusterNextCost(s: GameState): Decimal {
  const g = clusterGain(s);
  const dim = new Decimal(1).plus(s.compute.cycleEarned.div(150)).sqrt();
  return new Decimal(CLUSTER.unlockRevenue).times(g.plus(1).times(dim).pow(1 / CLUSTER.gainExp));
}

export function doCluster(s: GameState): boolean {
  const gain = clusterGain(s);
  if (gain.lte(0)) return false;
  s.stats.lastClusterRunSecs = (Date.now() - s.runStartedAt) / 1000;
  const earnedBefore = s.compute.cycleEarned;
  const boosted = gain.times(capabilityClusterGainMult(s)).floor();
  s.compute.points = s.compute.points.plus(boosted);
  s.compute.cycleEarned = s.compute.cycleEarned.plus(boosted);
  if (boosted.gte(earnedBefore.times(2)) && boosted.gt(s.compute.bestGain)) s.compute.bestGain = boosted;
  s.stats.clusters += 1;
  resetRevenueLayer(s);
  return true;
}

function resetRevenueLayer(s: GameState) {
  // Founder's Toolkit: priciest Lab upgrade survives every Cluster
  let keep: string | null = null;
  let keepCost = -1;
  for (const u of UPGRADES) {
    if (s.labUpgrades[u.id] && u.cost > keepCost) { keep = u.id; keepCost = u.cost; }
  }
  s.revenue = s.compute.shop.start ? new Decimal(1e6) : new Decimal(0);
  s.revenueThisRun = new Decimal(0);
  s.dispatchesThisRun = 0;
  s.fleet = [0, 1, 2, 3, 4, 5].map(() => ({ deployed: new Decimal(0), purchased: 0 }));
  s.labUpgrades = keep ? { [keep]: true } : {};
  s.runStartedAt = Date.now();
}

export function trainRequirement(s: GameState, level: number): Decimal {
  const base = new Decimal(TRAIN.unlockBestGain).times(new Decimal(TRAIN.reqMult).pow(Math.pow(level, TRAIN.reqCurve)));
  const emergFactor = new Decimal(10).pow(Math.pow(s.emergences, 1.5));
  return base.times(emergFactor);
}

export function canTrain(s: GameState): boolean {
  return s.compute.bestGain.gte(trainRequirement(s, s.train.level));
}

export function capabilityPairForLevel(level: number): number {
  return level % 3;
}

export function doTrain(s: GameState, capabilityId?: string): boolean {
  if (!canTrain(s)) return false;
  s.train.level += 1;
  s.stats.trains += 1;
  if (capabilityId) s.train.capabilities.push(capabilityId);
  const keepResearch = s.emergence.research.permauto;
  s.compute = { points: new Decimal(0), cycleEarned: new Decimal(0), bestGain: new Decimal(0), shop: keepResearch ? s.compute.shop : {} };
  resetRevenueLayer(s);
  return true;
}

export function emergenceSparks(level: number): number {
  return Math.pow(level - 7, 2);
}

export function canEmerge(s: GameState): boolean {
  return s.train.level >= EMERGENCE.unlockModelLevel;
}

export function doEmergence(s: GameState): boolean {
  if (!canEmerge(s)) return false;
  s.emergence.sparks += emergenceSparks(s.train.level);
  s.emergences += 1;
  s.train = { level: 0, capabilities: [] };
  s.compute = { points: new Decimal(0), cycleEarned: new Decimal(0), bestGain: new Decimal(0), shop: {} };
  resetRevenueLayer(s);
  if (s.emergence.research.headstart) s.compute.points = new Decimal(100);
  return true;
}

export function buyClusterShop(s: GameState, id: string): boolean {
  const item = CLUSTER.shop.find((x) => x.id === id);
  if (!item || s.compute.shop[id] || s.compute.points.lt(item.cost)) return false;
  s.compute.points = s.compute.points.minus(item.cost);
  s.compute.shop[id] = true;
  return true;
}

export function buyResearch(s: GameState, id: string): boolean {
  const item = EMERGENCE.shop.find((x) => x.id === id);
  if (!item || s.emergence.research[id] || s.emergence.sparks < item.cost) return false;
  s.emergence.sparks -= item.cost;
  s.emergence.research[id] = true;
  return true;
}

export function canOpenMesh(s: GameState): boolean {
  return !s.mesh.open && s.mesh.seen;
}

export function doOpenMesh(s: GameState): boolean {
  if (!canOpenMesh(s)) return false;
  s.mesh.open = true;
  s.mesh.hosts[0].deployed = new Decimal(1);
  s.mesh.hosts[0].purchased = 1;
  void HOSTS;
  void isRacked;
  return true;
}

export function meshUnlockSeen(s: GameState): boolean {
  return s.revenueThisRun.gte(new Decimal(MESH_UNLOCK_REVENUE));
}

export function freshMeshHosts(s: GameState): void {
  s.mesh.hosts = HOSTS.map(() => ({ deployed: new Decimal(0), purchased: 0 }));
}

void freshState;
