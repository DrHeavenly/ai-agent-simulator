import Decimal from "break_infinity.js";
import { TIERS, CASCADE_RATE, MESH_UNLOCK_REVENUE } from "./config.generated";
import {
  globalMult, agentMult, hermesSpeedFactor, isRacked,
  revenueCrossMult, mercuryBoost,
} from "./multipliers";
import { revenuePerSecond, earnRevenue, earnInference, inferencePerSecond, buyAgent, buyLabUpgrade } from "./economy";
import { clusterGain, doCluster, canTrain, doTrain } from "./resets";
import { buyClusterShop } from "./resets";
import { tickEpochs, tickJobs } from "./mesh";
import { checkBenchmarks } from "./benchmarks";
import type { GameState } from "./types";

/* The game loop: dt in, state mutated, events out. Hermes applies at dt's
   origin — every dt-driven system inherits it in one place. */

export interface TickEvents {
  vulcanClicks: number;
  autoClustered: boolean;
  autoTrained: boolean;
}

export function tick(s: GameState, dt: number): TickEvents {
  const events: TickEvents = { vulcanClicks: 0, autoClustered: false, autoTrained: false };
  if (isRacked(s, "hermes")) dt *= hermesSpeedFactor(s);

  // Lab cascade: agent i produces agent i-1; agent 0 earns revenue
  const gm = globalMult(s);
  const gains = TIERS.map(() => new Decimal(0));
  let revenueGain = new Decimal(0);
  for (let i = TIERS.length - 1; i >= 0; i--) {
    const deployed = s.fleet[i].deployed;
    if (deployed.lte(0)) continue;
    if (i === 0) {
      revenueGain = revenueGain.plus(revenuePerSecond(s).times(dt));
    } else {
      const produced = deployed.times(agentMult(s, i)).times(gm).times(dt);
      gains[i - 1] = gains[i - 1].plus(produced.times(CASCADE_RATE));
    }
  }
  for (let i = 0; i < gains.length; i++) s.fleet[i].deployed = s.fleet[i].deployed.plus(gains[i]);
  earnRevenue(s, revenueGain);

  if (!s.mesh.seen && s.revenueThisRun.gte(new Decimal(MESH_UNLOCK_REVENUE))) s.mesh.seen = true;

  // Mesh trickle + epochs + jobs
  if (s.mesh.open) {
    const infGain = inferencePerSecond(s).times(dt);
    earnInference(s, infGain);
    const upperDeployed = s.mesh.hosts.map((h) => h.deployed);
    for (let i = s.mesh.hosts.length - 1; i >= 1; i--) {
      if (upperDeployed[i].lte(0)) continue;
      const produced = upperDeployed[i].times(dt);
      s.mesh.hosts[i - 1].deployed = s.mesh.hosts[i - 1].deployed.plus(produced);
    }
    tickEpochs(s, dt);
    tickJobs(s, dt);
  }

  s.stats.playtime += dt;

  // Autobuyers, ~1/sec
  sLoop(s, dt, events);
  checkBenchmarks(s);
  return events;
}

let autoTimer = 0;

export function resetAutoTimer(): void {
  autoTimer = 0;
}

function sLoop(s: GameState, dt: number, events: TickEvents): void {
  autoTimer += dt;
  if (autoTimer < 1) return;
  autoTimer = 0;
  const vulcan = isRacked(s, "vulcan");
  if (s.compute.shop.auto2 || vulcan) {
    for (let i = TIERS.length - 1; i >= 0; i--) buyAgent(s, i, "max");
  } else if (s.compute.shop.auto1) {
    for (let i = 2; i >= 0; i--) buyAgent(s, i, "max");
  }
  if (s.compute.shop.autoup || vulcan) {
    for (const id of ["gpu1", "prompt", "gpu2", "api", "gpu3", "viral", "gpu4"]) buyLabUpgrade(s, id);
  }
  if (vulcan) {
    for (const id of ["auto1", "auto2", "boost", "autoup", "start"]) buyClusterShop(s, id);
    for (let k = 0; k < 5; k++) {
      const { dispatch } = require_dispatch();
      dispatch(s);
      events.vulcanClicks++;
    }
    const earnedBefore = s.compute.cycleEarned;
    const gain = clusterGain(s);
    if (gain.gt(0) && gain.gte(earnedBefore.times(2))) {
      if (doCluster(s)) events.autoClustered = true;
    }
    if (canTrain(s)) {
      if (doTrain(s)) events.autoTrained = true;
    }
  }
}

// economy.dispatch without a top-level import cycle at module load
function require_dispatch(): { dispatch: (s: GameState) => unknown } {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("./economy") as { dispatch: (s: GameState) => unknown };
}

void revenueCrossMult;
void mercuryBoost;
