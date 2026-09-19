import { describe, expect, it } from "vitest";
import Decimal from "break_infinity.js";
import { freshState } from "@/lib/game/state";
import { tick, resetAutoTimer } from "@/lib/game/tick";
import { buyAgent, dispatch, revenuePerSecond, agentCost } from "@/lib/game/economy";
import { clusterGain, doCluster, canTrain, trainRequirement, doTrain, doEmergence, canOpenMesh, doOpenMesh } from "@/lib/game/resets";
import { canUnlockFrontier, unlockFrontier, buyFrontierModel, rackModel, activeEnsembles } from "@/lib/game/frontier";
import { buyHost, buyCharter, epochInterval, settleEpoch, canSchism, doSchism, serveJob, tickJobs, stakeRevenue, schismRequirement } from "@/lib/game/mesh";
import { buildSave, applySave } from "@/lib/game/save";
import { nextRoadmap } from "@/lib/game/roadmap";
import { fmt, fmtRevenue, fmtInference } from "@/lib/game/format";

describe("lab economy", () => {
  it("first Runner costs $10 and earns revenue", () => {
    const s = freshState();
    expect(agentCost(0, 0, s).toNumber()).toBe(10);
    s.revenue = new Decimal(100);
    expect(buyAgent(s, 0, 1)).toBe(true);
    expect(s.fleet[0].purchased).toBe(1);
    tick(s, 1);
    expect(s.revenue.gt(90)).toBe(true);
  });
  it("dispatch earns flat + share and never goes obsolete", () => {
    const s = freshState();
    const before = s.revenue.toNumber();
    dispatch(s);
    expect(s.revenue.toNumber()).toBeGreaterThan(before);
    expect(s.totalDispatches).toBe(1);
  });
  it("cascade: upper agents feed lower ones", () => {
    const s = freshState();
    s.revenue = new Decimal(1e7);
    buyAgent(s, 0, 1);
    buyAgent(s, 1, 1);
    const r0 = s.fleet[0].deployed.toNumber();
    tick(s, 10);
    expect(s.fleet[0].deployed.toNumber()).toBeGreaterThan(r0);
  });
  it("revenue rate is zero with no fleet", () => {
    expect(revenuePerSecond(freshState()).toNumber()).toBe(0);
  });
});

describe("cluster/train/emergence", () => {
  it("cluster gain is zero below unlock, positive above", () => {
    const s = freshState();
    expect(clusterGain(s).toNumber()).toBe(0);
    s.revenueThisRun = new Decimal(1e18);
    expect(clusterGain(s).gt(0)).toBe(true);
  });
  it("cluster keeps Founder's Toolkit survivor", () => {
    const s = freshState();
    s.revenue = new Decimal(1e9);
    s.labUpgrades = { gpu1: true, gpu2: true };
    s.revenueThisRun = new Decimal(1e18);
    doCluster(s);
    expect(s.labUpgrades.gpu2).toBe(true);
    expect(s.labUpgrades.gpu1 ?? false).toBe(false);
    expect(s.stats.clusters).toBe(1);
  });
  it("train gates on record runs and grants capabilities", () => {
    const s = freshState();
    expect(canTrain(s)).toBe(false);
    s.compute.bestGain = trainRequirement(s, 0);
    expect(canTrain(s)).toBe(true);
    doTrain(s, "deepReasoning");
    expect(s.train.level).toBe(1);
    expect(s.train.capabilities).toContain("deepReasoning");
  });
  it("emergence pays sparks as (level-7)^2", () => {
    const s = freshState();
    s.train.level = 8;
    doEmergence(s);
    expect(s.emergence.sparks).toBe(1);
    expect(s.emergences).toBe(1);
  });
});

describe("frontier rack", () => {
  function unlocked(): ReturnType<typeof freshState> {
    const s = freshState();
    s.emergences = 3;
    s.emergence.sparks = 500;
    unlockFrontier(s);
    return s;
  }
  it("unlock costs 100 sparks + 3 emergences", () => {
    expect(canUnlockFrontier(freshState())).toBe(false);
    const s = unlocked();
    expect(s.frontier.unlocked).toBe(true);
    expect(s.emergence.sparks).toBe(400);
  });
  it("own 5 run 3, ensembles pay", () => {
    const s = unlocked();
    for (const id of ["vulcan", "mercury", "apollo", "hermes", "blackhole"]) buyFrontierModel(s, id);
    rackModel(s, "vulcan");
    rackModel(s, "hermes");
    rackModel(s, "apollo");
    expect(rackModel(s, "mercury")).toBe(false);
    expect(activeEnsembles(s).length).toBe(1);
  });
});

describe("mesh", () => {
  function open(): ReturnType<typeof freshState> {
    const s = freshState();
    s.mesh.seen = true;
    doOpenMesh(s);
    return s;
  }
  it("gateway latches and grants a Home Server", () => {
    expect(canOpenMesh(freshState())).toBe(false);
    const s = open();
    expect(s.mesh.open).toBe(true);
    expect(s.mesh.hosts[0].purchased).toBe(1);
  });
  it("staking converts revenue one-way", () => {
    const s = open();
    s.revenue = new Decimal(500);
    stakeRevenue(s);
    expect(s.mesh.staked.toNumber()).toBe(500);
    expect(s.revenue.toNumber()).toBe(0);
  });
  it("hosts gate on lifetime inference", () => {
    const s = open();
    s.mesh.inference = new Decimal(1e9);
    s.mesh.lifetimeInference = new Decimal(0);
    expect(buyHost(s, 2, 1)).toBe(false);
    s.mesh.lifetimeInference = new Decimal(1e9);
    expect(buyHost(s, 2, 1)).toBe(true);
  });
  it("epochs settle bursts with pity at 24", () => {
    const s = open();
    s.mesh.dryEpochs = 23;
    settleEpoch(s, new Decimal(10), () => 0.9999);
    expect(s.mesh.dryEpochs).toBe(0);
    expect(Object.keys(s.mesh.relics).length).toBe(1);
  });
  it("epoch interval shrinks with hosts, floored", () => {
    const s = open();
    const base = epochInterval(s);
    s.mesh.hosts[0].deployed = new Decimal(1e12);
    expect(epochInterval(s)).toBeLessThan(base);
    expect(epochInterval(s)).toBeGreaterThanOrEqual(2);
  });
  it("jobs accumulate and serve bursts", () => {
    const s = open();
    tickJobs(s, 100, () => 0.9999);
    expect(s.mesh.jobs.length).toBeGreaterThan(0);
    const id = s.mesh.jobs[0].id;
    expect(serveJob(s, id)).toBe(true);
  });
  it("schism resets hosts+charters, keeps relics+staked+doctrines", () => {
    const s = open();
    s.mesh.lifetimeInference = schismRequirement(s);
    s.mesh.staked = new Decimal(777);
    s.mesh.relics = { genesisShard: true };
    s.mesh.charters = { validatorBoost: true };
    s.mesh.hosts[1].purchased = 5;
    doSchism(s, "pos");
    expect(s.mesh.schisms).toBe(1);
    expect(s.mesh.doctrines).toContain("pos");
    expect(s.mesh.hosts[1].purchased).toBe(0);
    expect(s.mesh.charters.validatorBoost ?? false).toBe(false);
    expect(s.mesh.staked.toNumber()).toBe(777);
    expect(s.mesh.relics.genesisShard).toBe(true);
  });
  it("charters gate on lifetime", () => {
    const s = open();
    s.mesh.inference = new Decimal(1e6);
    expect(buyCharter(s, "validatorBoost")).toBe(false);
    s.mesh.lifetimeInference = new Decimal(1e6);
    expect(buyCharter(s, "validatorBoost")).toBe(true);
  });
});

describe("saves", () => {
  it("round-trips through strings", () => {
    const s = freshState();
    s.revenue = new Decimal(123);
    s.fleet[0].purchased = 5;
    s.fleet[0].deployed = new Decimal(5);
    const back = applySave(JSON.parse(JSON.stringify(buildSave(s))));
    expect(back?.revenue.toString()).toBe("123");
    expect(back?.fleet[0].purchased).toBe(5);
  });
  it("rejects wrong versions (no v1 migration)", () => {
    expect(applySave({ version: 7, game: {} })).toBe(null);
    expect(applySave({ version: 999, game: {} })).toBe(null);
  });
});

describe("roadmap + format", () => {
  it("roadmap advances monotonically", () => {
    const s = freshState();
    resetAutoTimer();
    expect(nextRoadmap(s)?.text).toContain("runner");
    s.fleet[0].purchased = 1;
    expect(nextRoadmap(s)).not.toBe(null);
  });
  it("formats revenue and inference", () => {
    expect(fmtRevenue(new Decimal(1500))).toBe("$1.50K");
    expect(fmtInference(new Decimal(2500000))).toContain("\u25c8");
    expect(fmt(999)).toBe("999");
  });
});
