import { FRONTIER } from "./config.generated";
import { isRacked } from "./multipliers";
import type { GameState } from "./types";

/* The Frontier rack: own 5, run 3. New ids, new lineage. */

export function canUnlockFrontier(s: GameState): boolean {
  return (
    !s.frontier.unlocked &&
    s.emergences >= FRONTIER.unlockEmergences &&
    s.emergence.sparks >= FRONTIER.unlockSparks
  );
}

export function unlockFrontier(s: GameState): boolean {
  if (!canUnlockFrontier(s)) return false;
  s.emergence.sparks -= FRONTIER.unlockSparks;
  s.frontier.unlocked = true;
  return true;
}

export function buyFrontierModel(s: GameState, id: string): boolean {
  if (!s.frontier.unlocked) return false;
  const m = FRONTIER.list.find((x) => x.id === id);
  if (!m || s.frontier.owned[id] || s.emergence.sparks < m.cost) return false;
  s.emergence.sparks -= m.cost;
  s.frontier.owned[id] = true;
  return true;
}

export function rackModel(s: GameState, id: string): boolean {
  if (!s.frontier.owned[id] || isRacked(s, id)) return false;
  if (s.frontier.racked.length >= FRONTIER.slots) return false;
  s.frontier.racked.push(id);
  return true;
}

export function unrackModel(s: GameState, id: string): boolean {
  const i = s.frontier.racked.indexOf(id);
  if (i === -1) return false;
  s.frontier.racked.splice(i, 1);
  return true;
}

export function activeEnsembles(s: GameState): { ids: string[]; name: string; mult: number }[] {
  return FRONTIER.ensembles.filter((e) => e.ids.every((id) => isRacked(s, id)));
}
