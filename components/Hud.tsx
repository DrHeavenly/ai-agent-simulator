"use client";

import { useGame, useGameVersion } from "@/lib/game/store";
import { revenuePerSecond, dispatchPower } from "@/lib/game/economy";
import { inferencePerSecond } from "@/lib/game/economy";
import { fmtRevenue, fmtInference } from "@/lib/game/format";
import { nextRoadmap } from "@/lib/game/roadmap";
import { setWorld, useWorld } from "@/lib/preferences";

/* The HUD: revenue + rate, mesh figures when open, roadmap pill, world
   switch. Machine voice throughout — tabular numerals. */

export default function Hud() {
  const s = useGame();
  useGameVersion();
  const world = useWorld();
  const goal = nextRoadmap(s);
  return (
    <div className="text-center">
      <p className="eyebrow">{world === "mesh" ? "The mesh" : "The lab"}</p>
      <p className="mt-2 font-mono text-4xl font-semibold tabular-nums text-ink sm:text-5xl">
        {fmtRevenue(s.revenue)}
      </p>
      <p className="mt-1 font-mono text-xs tabular-nums text-muted">
        {fmtRevenue(revenuePerSecond(s))}/sec · dispatch {fmtRevenue(dispatchPower(s))}
      </p>
      {s.mesh.open && (
        <p className="mt-1 font-mono text-xs tabular-nums text-muted">
          {fmtInference(s.mesh.inference)} · {fmtInference(inferencePerSecond(s))}/sec · staked {fmtRevenue(s.mesh.staked)}
        </p>
      )}
      {goal && (
        <p className="mx-auto mt-4 max-w-md border-y border-rule py-2 font-sans text-xs text-faint">
          <span className="uppercase tracking-[0.14em]">Next</span> · <span className="text-body">{goal.text}</span> · {goal.hint}
        </p>
      )}
      <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs">
        <button type="button" onClick={() => setWorld("lab")} aria-pressed={world === "lab"}
          className={`border px-3 py-1 transition-colors ${world === "lab" ? "border-rule-strong text-ink" : "border-rule text-faint hover:text-body"}`}>
          Lab
        </button>
        <button type="button" onClick={() => setWorld("mesh")} disabled={!s.mesh.open} aria-pressed={world === "mesh"}
          className={`border px-3 py-1 transition-colors disabled:opacity-35 ${world === "mesh" ? "border-rule-strong text-ink" : "border-rule text-faint hover:text-body"}`}>
          Mesh{s.mesh.open ? "" : " (locked)"}
        </button>
      </div>
    </div>
  );
}
