"use client";

import { useSyncExternalStore } from "react";

/* Player preferences. Each one is kept in localStorage, shared by every
   component that reads it — and, because `storage` fires cross-document, by a
   second tab open on another panel. */

function createPreference<T>(storageKey: string, read: (raw: string | null) => T, fallback: T) {
  const changeEvent = `${storageKey}-change`;
  function subscribe(callback: () => void) {
    const onStorage = (event: StorageEvent) => { if (event.key === storageKey) callback(); };
    window.addEventListener("storage", onStorage);
    window.addEventListener(changeEvent, callback);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(changeEvent, callback);
    };
  }
  const getSnapshot = () => read(window.localStorage.getItem(storageKey));
  return {
    useValue: () => useSyncExternalStore(subscribe, getSnapshot, () => fallback),
    setValue(value: T) {
      window.localStorage.setItem(storageKey, String(value));
      window.dispatchEvent(new Event(changeEvent));
    },
  };
}

export type World = "lab" | "mesh";

const world = createPreference<World>("aasi-v2-world", (raw) => (raw === "mesh" ? "mesh" : "lab"), "lab");
const sound = createPreference<boolean>("aasi-v2-sound", (raw) => raw !== "off", true);

export const useWorld = world.useValue;
export const setWorld = (value: World) => {
  world.setValue(value);
  document.documentElement.dataset.world = value === "mesh" ? "mesh" : "";
};

export const useSoundOn = sound.useValue;
export const setSoundOn = (value: boolean) => {
  sound.setValue(value);
  document.documentElement.dataset.sound = value ? "" : "off";
};
