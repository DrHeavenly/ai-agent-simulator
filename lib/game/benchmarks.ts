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
  { id: "firstDollar", name: "Seed Round", desc: "Earn your first dollar", check: (s) => s.lifetimeRevenue.gte(1) },
  { id: "rev1e3", name: "Ramen Profitable", desc: "Earn $1,000 lifetime", check: (s) => s.lifetimeRevenue.gte(1e3) },
  { id: "rev1e6", name: "Unicorn Larva", desc: "Earn $1M lifetime", check: (s) => s.lifetimeRevenue.gte(1e6) },
  { id: "rev1e9", name: "Decacorn", desc: "Earn $1B lifetime", check: (s) => s.lifetimeRevenue.gte(1e9) },
  { id: "rev1e12", name: "GDP of a Nation", desc: "Earn $1T lifetime", check: (s) => s.lifetimeRevenue.gte(1e12) },
  { id: "rev1e15", name: "Post-Scarcity", desc: "Earn $1Q lifetime", check: (s) => s.lifetimeRevenue.gte(1e15) },
  { id: "rev1e21", name: "Money Emergence", desc: "Earn $1e21 lifetime", check: (s) => s.lifetimeRevenue.gte(1e21) },
  { id: "agent0", name: "Hello World", desc: "Hire a Runner", check: (s) => s.fleet[0].purchased >= 1 },
  { id: "agent2", name: "It Codes Itself", desc: "Hire a Coder", check: (s) => s.fleet[2].purchased >= 1 },
  { id: "agent5", name: "The Swarm Wakes", desc: "Hire a Swarm", check: (s) => s.fleet[5].purchased >= 1 },
  { id: "agent0x100", name: "Call Center", desc: "100 hired Runners", check: (s) => s.fleet[0].purchased >= 100 },
  { id: "allAgents25", name: "Org Chart", desc: "25+ hired of every agent", check: (s) => s.fleet.every((f) => f.purchased >= 25) },
  { id: "dispatch100", name: "Prompt Engineer", desc: "Dispatch 100 prompts", check: (s) => s.totalDispatches >= 100 },
  { id: "dispatch2500", name: "Carpal Tunnel", desc: "Dispatch 2,500 prompts", check: (s) => s.totalDispatches >= 2500 },
  { id: "rate1e6", name: "Printing Money", desc: "Exceed $1M/sec", check: (s) => revenuePerSecond(s).gte(1e6) },
  { id: "rate1e12", name: "Firehose", desc: "Exceed $1T/sec", check: (s) => revenuePerSecond(s).gte(1e12) },
  { id: "cluster1", name: "First Rack", desc: "Rent the Cluster", check: (s) => s.stats.clusters >= 1 },
  { id: "cluster10", name: "Serial Renter", desc: "Rent 10 times", check: (s) => s.stats.clusters >= 10 },
  { id: "train1", name: "Foundation v1", desc: "Train your first version", check: (s) => s.train.level >= 1 },
  { id: "train8", name: "Frontier Lab", desc: "Reach v8", check: (s) => s.train.level >= 8 || s.emergences >= 1 },
  { id: "emerge1", name: "The Event", desc: "Trigger Emergence", check: (s) => s.emergences >= 1 },
  { id: "emerge3", name: "Recursive Self-Improvement", desc: "3 Emergences", check: (s) => s.emergences >= 3 },
  { id: "meshOnce", name: "Mesh Listed", desc: "Open the Mesh", check: (s) => s.mesh.open },
  { id: "frontierOne", name: "Breakthrough", desc: "Buy a Frontier model", check: (s) => Object.keys(s.frontier.owned).length >= 1 },
  { id: "frontierRack3", name: "Full Rack", desc: "Rack 3 models at once", check: (s) => s.frontier.racked.length >= 3 },
  { id: "ensemble1", name: "Chemistry", desc: "Form an Ensemble", check: (s) => s.frontier.racked.length >= 2 },
  { id: "inf1", name: "First Serve", desc: "Earn 1 Inference", check: (s) => s.mesh.lifetimeInference.gte(1) },
  { id: "inf1e6", name: "Hyperscale", desc: "Earn 1,000,000 Inference", check: (s) => s.mesh.lifetimeInference.gte(1e6) },
  { id: "chartersAll", name: "Fully Governed", desc: "Pass every Charter", check: (s) => CHARTERS.every((c) => s.mesh.charters[c.id]) },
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
