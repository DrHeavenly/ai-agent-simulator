import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(__dirname, "..");
function readYaml(name: string): string {
  return fs.readFileSync(path.join(REPO_ROOT, "config", name), "utf-8");
}

describe("config files exist", () => {
  it("pipeline.yaml names save key, version, tick rate", () => {
    const text = readYaml("pipeline.yaml");
    expect(text).toMatch(/key:\s*"ai_agent_sim_v2"/);
    expect(text).toMatch(/version:\s*\d+/);
    expect(text).toMatch(/tickRate:\s*10/);
  });
  it("balance.yaml carries the Lab fleet and all five reset layers", () => {
    const text = readYaml("balance.yaml");
    for (const id of ["chatbot", "copywriter", "coder", "researcher", "manager", "swarm"]) {
      expect(text).toContain(`id: ${id}`);
    }
    for (const key of ["cluster:", "train:", "emergence:", "frontier:", "mesh:", "blockchain:"]) {
      expect(text).toContain(key);
    }
    expect(text).toContain("capabilities:");
    expect(text).toContain("ensembles:");
    expect(text).toContain("epochPity:");
    expect(text).toContain("trustCap:");
  });
  it("palette.yaml names lab, mesh, and the device tables", () => {
    const text = readYaml("palette.yaml");
    expect(text).toContain("lab:");
    expect(text).toContain("mesh:");
    expect(text).toContain("fleet:");
    expect(text).toContain("frontier:");
    expect(text).toContain("relics:");
  });
});
