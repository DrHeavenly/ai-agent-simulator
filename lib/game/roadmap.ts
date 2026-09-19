import { TIERS, CHARTERS } from "./config.generated";
import { revenuePerSecond, hostGateMet } from "./economy";
import { trainRequirement } from "./resets";
import type { GameState } from "./types";

/* The monotonic roadmap. A completed item NEVER reappears. roadmapIndex
   persists; checking advances it past everything already true. */

export interface RoadmapItem {
  text: string;
  hint: string;
}

function items(s: GameState): { text: string; hint: string; done: (s: GameState) => boolean }[] {
  const list: { text: string; hint: string; done: (s: GameState) => boolean }[] = [
    { text: "Hire your first Runner", hint: "dispatch prompts", done: (x) => x.fleet[0].purchased >= 1 },
  ];
  for (let i = 1; i < TIERS.length; i++) {
    list.push({
      text: `Hire ${TIERS[i].name}`,
      hint: `${TIERS[i].name} console`,
      done: (x) => x.fleet[i].purchased >= 1,
    });
  }
  list.push(
    { text: "Rent the Cluster", hint: "liquidate for GPU-hours", done: (x) => x.stats.clusters >= 1 },
    { text: "Train v1", hint: "ship the first model", done: (x) => x.train.level >= 1 },
    { text: "Reach v8", hint: "the Emergence threshold", done: (x) => x.train.level >= 8 || x.emergences >= 1 },
    { text: "Trigger Emergence", hint: "sparks, forever", done: (x) => x.emergences >= 1 },
    { text: "Emergence ×3", hint: "the Frontier stirs", done: (x) => x.emergences >= 3 },
    { text: "Rack the Frontier", hint: "unlock the breakthroughs", done: (x) => x.frontier.unlocked },
    { text: "Open the Mesh", hint: "publish your weights", done: (x) => x.mesh.open },
    { text: "Serve from an Inference host", hint: "first Inference-tier host", done: (x) => x.mesh.hosts.some((h, i) => i >= 2 && hostGateMet(x, i) && h.purchased >= 1) },
    { text: "Pass every Charter", hint: "govern the Mesh", done: (x) => CHARTERS.every((c) => x.mesh.charters[c.id]) },
  );
  return list;
}

export function nextRoadmap(s: GameState): RoadmapItem | null {
  const all = items(s);
  while (s.roadmapIndex < all.length && all[s.roadmapIndex].done(s)) s.roadmapIndex++;
  if (s.roadmapIndex >= all.length) return null;
  const cur = all[s.roadmapIndex];
  return { text: cur.text, hint: cur.hint };
}

export function roadmapProgress(s: GameState): { done: number; total: number } {
  const all = items(s);
  let done = 0;
  for (const it of all) if (it.done(s)) done++;
  return { done, total: all.length };
}

void revenuePerSecond;
void trainRequirement;
