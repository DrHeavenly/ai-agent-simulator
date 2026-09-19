import { describe, expect, it } from "vitest";
import { LAB_ACCENT, MESH_ACCENT, DEFAULT_ACCENT, worldAccent, deviceAccent } from "@/lib/palette";

describe("world accents", () => {
  it("resolves each world to its own colour", () => {
    expect(worldAccent("lab")).toBe(LAB_ACCENT);
    expect(worldAccent("mesh")).toBe(MESH_ACCENT);
  });
  it("keeps legacy aliases working", () => {
    expect(worldAccent("sim")).toBe(LAB_ACCENT);
    expect(worldAccent("chain")).toBe(MESH_ACCENT);
  });
  it("falls back to the default sign", () => {
    expect(worldAccent("both")).toBe(DEFAULT_ACCENT);
  });
});

describe("device accents", () => {
  it("colours every fleet agent distinctly", () => {
    const ids = ["runner", "copywriter", "coder", "researcher", "manager", "swarm"];
    const colours = new Set(ids.map((id) => deviceAccent("fleet", id)));
    expect(colours.size).toBe(ids.length);
  });
  it("falls back for unknown devices", () => {
    expect(deviceAccent("relic", "nope")).toBe(DEFAULT_ACCENT);
  });
});

describe("frontier models", () => {
  it("colours all five distinctly", () => {
    const ids = ["vulcan", "mercury", "apollo", "hermes", "blackhole"];
    const colours = new Set(ids.map((id) => deviceAccent("frontier", id)));
    expect(colours.size).toBe(ids.length);
  });
});
