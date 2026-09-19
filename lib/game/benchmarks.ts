import Decimal from "break_infinity.js";
import { CHARTERS } from "./config.generated";
import { revenuePerSecond } from "./economy";
import type { GameState } from "./types";

/* Benchmarks (achievements). Each fires once; each pays its bonus forever. */

export interface BenchmarkDef {
  id: string;
  name: string;
  desc: string;
  check: (s: GameState) => boolean;
}

export const BENCHMARKS: BenchmarkDef[] = [
  { id: "firstDollar", name: "seed round", desc: "first dollar earned", check: (s) => s.lifetimeRevenue.gte(1) },
  { id: "rev1e3", name: "ramen profitable", desc: "$1k lifetime", check: (s) => s.lifetimeRevenue.gte(1e3) },
  { id: "rev1e6", name: "unicorn larva", desc: "$1m lifetime", check: (s) => s.lifetimeRevenue.gte(1e6) },
  { id: "rev1e9", name: "decacorn", desc: "$1b lifetime", check: (s) => s.lifetimeRevenue.gte(1e9) },
  { id: "rev1e12", name: "gdp of a nation", desc: "$1t lifetime", check: (s) => s.lifetimeRevenue.gte(1e12) },
  { id: "rev1e15", name: "post-scarcity", desc: "$1q lifetime", check: (s) => s.lifetimeRevenue.gte(1e15) },
  { id: "rev1e21", name: "money emergence", desc: "$1e21 lifetime", check: (s) => s.lifetimeRevenue.gte(1e21) },
  { id: "agent0", name: "hello world", desc: "hired a runner", check: (s) => s.fleet[0].purchased >= 1 },
  { id: "agent2", name: "it codes itself", desc: "hired a coder", check: (s) => s.fleet[2].purchased >= 1 },
  { id: "agent5", name: "swarm wakes", desc: "hired a swarm", check: (s) => s.fleet[5].purchased >= 1 },
  { id: "agent0x100", name: "call center", desc: "100 runners hired", check: (s) => s.fleet[0].purchased >= 100 },
  { id: "allAgents25", name: "org chart", desc: "25 of everything hired", check: (s) => s.fleet.every((f) => f.purchased >= 25) },
  { id: "dispatch100", name: "prompt engineer", desc: "100 prompts run", check: (s) => s.totalDispatches >= 100 },
  { id: "dispatch2500", name: "carpal tunnel", desc: "2500 prompts run", check: (s) => s.totalDispatches >= 2500 },
  { id: "rate1e6", name: "printing money", desc: "$1m/sec", check: (s) => revenuePerSecond(s).gte(1e6) },
  { id: "rate1e12", name: "firehose", desc: "$1t/sec", check: (s) => revenuePerSecond(s).gte(1e12) },
  { id: "cluster1", name: "first rack", desc: "rented the cluster", check: (s) => s.stats.clusters >= 1 },
  { id: "cluster10", name: "serial renter", desc: "10 clusters rented", check: (s) => s.stats.clusters >= 10 },
  { id: "train1", name: "foundation v1", desc: "trained v1", check: (s) => s.train.level >= 1 },
  { id: "train8", name: "frontier lab", desc: "hit v8", check: (s) => s.train.level >= 8 || s.emergences >= 1 },
  { id: "emerge1", name: "the event", desc: "emergence happened", check: (s) => s.emergences >= 1 },
  { id: "emerge3", name: "recursive self-improvement", desc: "3 emergences", check: (s) => s.emergences >= 3 },
  { id: "meshOnce", name: "mesh listed", desc: "opened the mesh", check: (s) => s.mesh.open },
  { id: "frontierOne", name: "breakthrough", desc: "bought a frontier unit", check: (s) => Object.keys(s.frontier.owned).length >= 1 },
  { id: "frontierRack3", name: "full rack", desc: "3 units running", check: (s) => s.frontier.racked.length >= 3 },
  { id: "ensemble1", name: "chemistry", desc: "an ensemble went live", check: (s) => s.frontier.racked.length >= 2 },
  { id: "inf1", name: "first serve", desc: "1 inference earned", check: (s) => s.mesh.lifetimeInference.gte(1) },
  { id: "inf1e6", name: "hyperscale", desc: "1m inference", check: (s) => s.mesh.lifetimeInference.gte(1e6) },
  { id: "chartersAll", name: "fully governed", desc: "every charter passed", check: (s) => CHARTERS.every((c) => s.mesh.charters[c.id]) },
];

export function checkBenchmarks(s: GameState): string[] {
  const fired: string[] = [];
  for (const b of BENCHMARKS) {
    if (!s.benchmarks[b.id] && b.check(s)) {
      s.benchmarks[b.id] = Date.now();
      fired.push(b.id);
    }
  }
  return fired;
}

void Decimal;
