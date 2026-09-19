import Decimal from "break_infinity.js";
import { HOSTS } from "./config.generated";
import type { GameState } from "./types";

/* Fresh v2 state. Nothing here reads a v1 save — the lineage was wiped. */

export function freshState(): GameState {
  return {
    revenue: new Decimal(0),
    lifetimeRevenue: new Decimal(0),
    revenueThisRun: new Decimal(0),
    fleet: [0, 1, 2, 3, 4, 5].map(() => ({ deployed: new Decimal(0), purchased: 0 })),
    labUpgrades: {},
    totalDispatches: 0,
    dispatchesThisRun: 0,
    runStartedAt: Date.now(),
    compute: { points: new Decimal(0), cycleEarned: new Decimal(0), bestGain: new Decimal(0), shop: {} },
    train: { level: 0, capabilities: [] },
    emergence: { sparks: 0, research: {} },
    emergences: 0,
    frontier: { unlocked: false, owned: {}, racked: [] },
    mesh: {
      open: false, seen: false,
      inference: new Decimal(0), lifetimeInference: new Decimal(0), staked: new Decimal(0),
      hosts: HOSTS.map(() => ({ deployed: new Decimal(0), purchased: 0 })),
      charters: {}, epochTimer: 0, epochsSettled: 0, dryEpochs: 0,
      relics: {}, schisms: 0, doctrines: [],
      jobs: [], jobTimer: 0, jobNextId: 0,
    },
    benchmarks: {},
    stats: { clusters: 0, trains: 0, playtime: 0, lastClusterRunSecs: null },
    settings: { soundOn: true },
    roadmapIndex: 0,
    lastSaveTime: Date.now(),
  };
}
