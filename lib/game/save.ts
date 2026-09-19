import Decimal from "break_infinity.js";
import { SAVE_KEY, SAVE_VERSION, HOSTS } from "./config.generated";
import { freshState } from "./state";
import { dec } from "./decimal";
import type { GameState } from "./types";

/* v2 saves only. No v1 save migrates — the lineage was wiped. Decimal fields
   serialize as strings (break_infinity's own toJSON is lossy). */

export function buildSave(s: GameState): { version: number; lastSaveTime: number; game: unknown } {
  return {
    version: SAVE_VERSION,
    lastSaveTime: Date.now(),
    game: {
      ...s,
      revenue: s.revenue.toString(),
      lifetimeRevenue: s.lifetimeRevenue.toString(),
      revenueThisRun: s.revenueThisRun.toString(),
      fleet: s.fleet.map((f) => ({ purchased: f.purchased, deployed: f.deployed.toString() })),
      compute: {
        ...s.compute,
        points: s.compute.points.toString(),
        cycleEarned: s.compute.cycleEarned.toString(),
        bestGain: s.compute.bestGain.toString(),
      },
      mesh: {
        ...s.mesh,
        inference: s.mesh.inference.toString(),
        lifetimeInference: s.mesh.lifetimeInference.toString(),
        staked: s.mesh.staked.toString(),
        hosts: s.mesh.hosts.map((h) => ({ purchased: h.purchased, deployed: h.deployed.toString() })),
      },
    },
  };
}

export function applySave(data: { version?: number; game?: Record<string, unknown> }): GameState | null {
  if (!data || typeof data !== "object" || !data.game) return null;
  if (data.version !== SAVE_VERSION) return null;
  const fresh = freshState();
  const g = data.game as Record<string, unknown>;
  const s: GameState = { ...fresh, ...(g as Partial<GameState>) };
  s.revenue = dec(s.revenue as unknown as string);
  s.lifetimeRevenue = dec(s.lifetimeRevenue as unknown as string);
  s.revenueThisRun = dec(s.revenueThisRun as unknown as string);
  s.fleet = (g.fleet as { purchased: number; deployed: string }[] ?? []).map((f, i) => ({
    purchased: f?.purchased ?? 0,
    deployed: dec(f?.deployed),
  }));
  while (s.fleet.length < 6) s.fleet.push({ purchased: 0, deployed: new Decimal(0) });
  const comp = g.compute as { points: string; cycleEarned: string; bestGain: string; shop: Record<string, true> } | undefined;
  s.compute = {
    points: dec(comp?.points),
    cycleEarned: dec(comp?.cycleEarned),
    bestGain: dec(comp?.bestGain),
    shop: comp?.shop ?? {},
  };
  const mesh = g.mesh as {
    inference: string; lifetimeInference: string; staked: string;
    hosts: { purchased: number; deployed: string }[];
  } | undefined;
  s.mesh = { ...fresh.mesh, ...((g.mesh as Partial<GameState["mesh"]>) ?? {}) };
  s.mesh.inference = dec(mesh?.inference);
  s.mesh.lifetimeInference = dec(mesh?.lifetimeInference);
  s.mesh.staked = dec(mesh?.staked);
  s.mesh.hosts = (mesh?.hosts ?? []).map((h) => ({ purchased: h?.purchased ?? 0, deployed: dec(h?.deployed) }));
  while (s.mesh.hosts.length < HOSTS.length) s.mesh.hosts.push({ purchased: 0, deployed: new Decimal(0) });
  if (!Array.isArray(s.mesh.doctrines)) s.mesh.doctrines = [];
  if (!Array.isArray(s.mesh.jobs)) s.mesh.jobs = [];
  if (!Array.isArray(s.frontier.racked)) s.frontier.racked = [];
  if (!Array.isArray(s.train.capabilities)) s.train.capabilities = [];
  s.lastSaveTime = Date.now();
  return s;
}

export function save(s: GameState): void {
  s.lastSaveTime = Date.now();
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(buildSave(s)));
  } catch {
    /* private mode */
  }
}

export function load(): GameState | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(SAVE_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    return applySave(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function exportSave(s: GameState): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(buildSave(s)))));
}

export function importSave(str: string): GameState | null {
  try {
    return applySave(JSON.parse(decodeURIComponent(escape(atob(str.trim())))));
  } catch {
    return null;
  }
}

export function hardReset(): GameState {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* private mode */
  }
  return freshState();
}

void Decimal;
