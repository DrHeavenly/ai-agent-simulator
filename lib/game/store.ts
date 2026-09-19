"use client";

import { useSyncExternalStore } from "react";
import Decimal from "break_infinity.js";
import { freshState } from "./state";
import { tick, resetAutoTimer } from "./tick";
import { save, load, hardReset, exportSave, importSave } from "./save";
import { TICK_RATE, AUTOSAVE_MS, SAVE_KEY, OFFLINE_CAP_SECS } from "./config.generated";
import type { GameState } from "./types";

/* The live game store: one GameState, 10Hz sim, version-bumped React
   snapshots. Components subscribe; the sim never sees React.

   Render discipline (design audit 2026-09-19): the sim ticks at 10Hz but
   React only needs ~2Hz for text. Text components subscribe via
   useSlowVersion (500ms cadence) instead of useGameVersion, so rows update
   in place without re-render churn. Buttons that need instant feedback
   (dispatch, buy) mutate + emit directly and feel instant. */

let state: GameState = freshState();
let version = 0;
let booted = false;
const listeners = new Set<() => void>();
const slowListeners = new Set<() => void>();

function emit(): void {
  version++;
  for (const l of listeners) l();
}

function emitSlow(): void {
  for (const l of slowListeners) l();
}

function subscribeSlow(cb: () => void): () => void {
  slowListeners.add(cb);
  return () => {
    slowListeners.delete(cb);
  };
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): GameState {
  return state;
}

function getVersion(): number {
  return version;
}

export function useGame(): GameState {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return state;
}

/** useGameVersion is kept for the one case that needs it: none right now.
    Buttons get instant feedback from mutate()+emit, text uses useSlowVersion.
   	dispatch console keeps its own fast line via mutate. */

export function useGameVersion(): number {
  return useSyncExternalStore(subscribe, getVersion, getVersion);
}

/** Slow subscription: re-renders at most every 500ms. Use for all ticking
    text (rates, counts, figures). Buttons keep useGameVersion or direct
    mutate for instant press feedback. */
export function useSlowVersion(): number {
  return useSyncExternalStore(subscribeSlow, getVersion, getVersion);
}

export function mutate(fn: (s: GameState) => void): void {
  fn(state);
  save(state);
  emit();
}

export function boot(): { offlineSecs: number } {
  if (booted) return { offlineSecs: 0 };
  booted = true;
  resetAutoTimer();
  const loaded = load();
  let offlineSecs = 0;
  if (loaded) {
    state = loaded;
    // Bounded offline catch-up (notes.md): lump ticks at 1s steps, capped.
    const elapsed = Math.min((Date.now() - state.lastSaveTime) / 1000, OFFLINE_CAP_SECS);
    if (elapsed >= 10) {
      const steps = Math.min(Math.floor(elapsed), 2000);
      for (let i = 0; i < steps; i++) tick(state, 1);
      offlineSecs = elapsed;
    }
  }
  state.lastSaveTime = Date.now();
  const dt = 1 / TICK_RATE;
  setInterval(() => {
    tick(state, dt);
    emit();
  }, 1000 / TICK_RATE);
  setInterval(() => {
    emitSlow();
  }, 500);
  setInterval(() => save(state), AUTOSAVE_MS);
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    void raw;
  } catch {
    /* private mode */
  }
  emit();
  return { offlineSecs };
}

export function resetGame(): void {
  state = hardReset();
  resetAutoTimer();
  save(state);
  emit();
}

export function exportGame(): string {
  return exportSave(state);
}

export function importGame(str: string): boolean {
  const next = importSave(str);
  if (!next) return false;
  state = next;
  save(state);
  emit();
  return true;
}

void Decimal;
