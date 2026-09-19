"use client";

import { useEffect } from "react";

/* One-time wipe of the v1 lineage (2026-09-19): the old save key, the old
   preference keys, and any archived-save import string a player may have
   pasted into storage. Runs once per browser, before anything reads saves —
   the v2 sim (SAVE_KEY ai_agent_sim_v2) starts clean and never migrates. */

const LEGACY_KEYS = [
  "ai_agent_sim_v1",
  "aasi-world",
  "aasi-sound",
  "ai_agent_sim_save",
  "ai-agent-simulator-save",
];

export default function WipeLegacyData() {
  useEffect(() => {
    try {
      if (localStorage.getItem("aasi-v2-wiped") === "1") return;
      for (const key of LEGACY_KEYS) localStorage.removeItem(key);
      localStorage.setItem("aasi-v2-wiped", "1");
    } catch {
      /* private mode — nothing to wipe */
    }
  }, []);
  return null;
}
