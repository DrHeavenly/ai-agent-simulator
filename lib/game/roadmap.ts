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
    { text: "hire a runner", hint: "run a prompt first", done: (x) => x.fleet[0].purchased >= 1 },
  ];
  for (let i = 1; i < TIERS.length; i++) {
    list.push({
      text: `Hire ${TIERS[i].name}`,
      hint: `${TIERS[i].name} console`,
      done: (x) => x.fleet[i].purchased >= 1,
    });
  }
  list.push(
    { text: "rent the cluster", hint: "sell the company for gpus", done: (x) => x.stats.clusters >= 1 },
    { text: "train v1", hint: "ship something", done: (x) => x.train.level >= 1 },
    { text: "hit v8", hint: "emergence needs this", done: (x) => x.train.level >= 8 || x.emergences >= 1 },
    { text: "run emergence", hint: "sparks, forever", done: (x) => x.emergences >= 1 },
    { text: "3 emergences", hint: "frontier wakes up", done: (x) => x.emergences >= 3 },
    { text: "open the rack", hint: "unlock the units", done: (x) => x.frontier.unlocked },
    { text: "open the mesh", hint: "publish the weights", done: (x) => x.mesh.open },
    { text: "serve from a real host", hint: "past the staked tier", done: (x) => x.mesh.hosts.some((h, i) => i >= 2 && hostGateMet(x, i) && h.purchased >= 1) },
    { text: "pass every charter", hint: "govern the mesh", done: (x) => CHARTERS.every((c) => x.mesh.charters[c.id]) },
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
