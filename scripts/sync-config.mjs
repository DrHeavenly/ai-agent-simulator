import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "..");
const CHECK_ONLY = process.argv.includes("--check");

function fail(key, msg) {
  console.error(`config error [${key}]: ${msg}`);
  process.exitCode = 1;
}

function get(text, key) {
  let found;
  for (const line of text.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    if (!t.startsWith(key + ":")) continue;
    const rest = t.slice(key.length + 1).trim();
    if (!rest || rest.startsWith("#")) continue;
    found = rest.split("#")[0].trim().replace(/^["'`]|["'`]$/g, "");
  }
  return found;
}

function main() {
  const pipe = fs.readFileSync(path.join(REPO_ROOT, "config", "pipeline.yaml"), "utf-8");
  const bal = fs.readFileSync(path.join(REPO_ROOT, "config", "balance.yaml"), "utf-8");
  const pal = fs.readFileSync(path.join(REPO_ROOT, "config", "palette.yaml"), "utf-8");

  const saveKey = get(pipe, "key");
  if (!saveKey || !saveKey.includes("ai_agent_sim")) fail("pipeline.save.key", "bad key");
  const ver = Number(get(pipe, "version"));
  if (!Number.isFinite(ver) || ver < 1 || ver > 999) fail("pipeline.save.version", "need 1..999");
  const tickRate = Number(get(pipe, "tickRate"));
  if (!Number.isFinite(tickRate) || tickRate < 1 || tickRate > 60) fail("pipeline.tickRate", "need 1..60");

  for (const id of ["chatbot", "copywriter", "coder", "researcher", "manager", "swarm"]) {
    if (!bal.includes("id: " + id)) fail("balance.tiers", "missing " + id);
  }
  for (const k of ["cluster:", "train:", "emergence:", "frontier:", "mesh:", "blockchain:"]) {
    if (!bal.includes(k)) fail("balance." + k, "missing section");
  }
  if (!bal.includes('unlockRevenue: "1e1000"')) fail("balance.mesh", "need string 1e1000");
  for (const id of ["noderunner", "staking", "mining", "dao", "whale"]) {
    if (!bal.includes("id: " + id)) fail("balance.hosts", "missing " + id);
  }
  for (const id of ["genesisShard", "deadWalletKey", "badge51", "coldSeed", "consensusRelic", "forkBit", "whaleLedger", "nullCoin"]) {
    if (!bal.includes("id: " + id)) fail("balance.relics", "missing " + id);
  }
  for (const id of ["deepReasoning", "wideContext", "toolformer", "distillation", "sparseMoe", "rlhf"]) {
    if (!bal.includes("id: " + id)) fail("balance.caps", "missing " + id);
  }
  if (!bal.includes("epochPity:")) fail("balance.pity", "missing");
  if (!bal.includes("trustCap:")) fail("balance.trust", "missing");
  if (!bal.includes("ensembles:")) fail("balance.ensembles", "missing");
  if (!pal.includes("lab:") || !pal.includes("mesh:")) fail("palette.worlds", "need lab+mesh");
  if (!pal.includes("fleet:")) fail("palette.fleet", "missing");

  if (process.exitCode) {
    console.error("config check FAILED");
    return;
  }
  console.log("config check OK (v8 theme)");
  if (CHECK_ONLY) return;
  const out =
    "// GENERATED - never edit by hand.\n" +
    'export const SAVE_KEY = "ai_agent_sim_v2" as const;\n' +
    "export const SAVE_VERSION = 1 as const;\n" +
    "export const TICK_RATE = 10 as const;\n" +
    "export const AUTOSAVE_MS = 10000 as const;\n" +
    "export const MASTER_GAIN = 0.16 as const;\n" +
    'export const MESH_UNLOCK_REVENUE = "1e1000" as const;\n' +
    "export const FRONTIER_SLOTS = 3 as const;\n" +
    "export const FRONTIER_UNLOCK_SPARKS = 100 as const;\n" +
    "export const FRONTIER_UNLOCK_EMERGENCES = 3 as const;\n" +
    "export const EPOCH_PITY = 24 as const;\n" +
    "export const JOB_CAP = 8 as const;\n" +
    "export const JOB_GEN_SECS = 20 as const;\n" +
    "export const JOB_BURST_SECS = 60 as const;\n" +
    "export const TRUST_CAP = 3 as const;\n";
  const outPath = path.join(REPO_ROOT, "lib", "game", "config.generated.ts");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out);
  console.log("wrote lib/game/config.generated.ts");
}

main();
