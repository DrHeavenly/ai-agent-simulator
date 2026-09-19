import type Decimal from "break_infinity.js";

/* The full v2 game state. Field names are NEW (no v1 save migrates); the
   balance `id` fields referenced here are the permanent save keys. */

export interface FleetUnit {
  deployed: Decimal;
  purchased: number;
}

export interface HostUnit {
  deployed: Decimal;
  purchased: number;
}

export interface Job {
  id: number;
  priority: boolean;
}

export interface MeshState {
  open: boolean;
  seen: boolean;
  inference: Decimal;
  lifetimeInference: Decimal;
  staked: Decimal;
  hosts: HostUnit[];
  charters: Record<string, true>;
  epochTimer: number;
  epochsSettled: number;
  dryEpochs: number;
  relics: Record<string, true>;
  schisms: number;
  doctrines: string[];
  jobs: Job[];
  jobTimer: number;
  jobNextId: number;
}

export interface FrontierState {
  unlocked: boolean;
  owned: Record<string, true>;
  racked: string[];
}

export interface GameState {
  revenue: Decimal;
  lifetimeRevenue: Decimal;
  revenueThisRun: Decimal;
  fleet: FleetUnit[];
  labUpgrades: Record<string, true>;
  totalDispatches: number;
  dispatchesThisRun: number;
  runStartedAt: number;
  compute: { points: Decimal; cycleEarned: Decimal; bestGain: Decimal; shop: Record<string, true> };
  train: { level: number; capabilities: string[] };
  emergence: { sparks: number; research: Record<string, true> };
  emergences: number;
  frontier: FrontierState;
  mesh: MeshState;
  benchmarks: Record<string, number>;
  stats: { clusters: number; trains: number; playtime: number; lastClusterRunSecs: number | null };
  settings: { soundOn: boolean };
  roadmapIndex: number;
  lastSaveTime: number;
}
