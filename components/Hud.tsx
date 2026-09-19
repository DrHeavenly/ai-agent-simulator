"use client";

import { useGame, useGameVersion } from "@/lib/game/store";
import { revenuePerSecond, dispatchPower } from "@/lib/game/economy";
import { inferencePerSecond } from "@/lib/game/economy";
import { fmtRevenue, fmtInference } from "@/lib/game/format";
import { nextRoadmap } from "@/lib/game/roadmap";
import { setWorld, useWorld } from "@/lib/preferences";

/* The status board: big phosphor figures, roadmap directive, world switch.
   Mono throughout — tabular numerals. */

export default function Hud() {
  const s = useGame();
  useGameVersion();
  const world = useWorld();
  const goal = nextRoadmap(s);
  return (
    <div className="text-center">
      <p><span className="pill">{world === "mesh" ? "mesh // live" : "lab // live"}</span></p>
      <p className="mt-3 font-mono text-5xl font-bold tabular-nums text-ink sm:text-6xl" style={{ textShadow: "0 0 24px var(--accent-dim), 0 0 64px var(--accent-dim)" }}>
        {fmtRevenue(s.revenue)}
      </p>
      <p className="mt-2 font-mono text-xs tabular-nums text-muted">
        +{fmtRevenue(revenuePerSecond(s))}/s · dispatch {fmtRevenue(dispatchPower(s))}
      </p>
      {s.mesh.open && (
        <p className="mt-1 font-mono text-xs tabular-nums text-muted">
          {fmtInference(s.mesh.inference)} · +{fmtInference(inferencePerSecond(s))}/s · staked {fmtRevenue(s.mesh.staked)}
        </p>
      )}
      {goal && (
        <p className="mx-auto mt-4 max-w-md border-y border-rule py-2 font-mono text-xs text-faint">
          <span className="text-signal">&gt; NEXT:</span> <span className="text-body">{goal.text}</span> <span className="text-ghost">// {goal.hint}</span>
        </p>
      )}
      <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs">
        <button type="button" onClick={() => setWorld("lab")} aria-pressed={world === "lab"}
          className={`border px-3 py-1 transition-colors ${world === "lab" ? "border-rule-strong text-ink" : "border-rule text-faint hover:text-body"}`}>
          [lab]
        </button>
        <button type="button" onClick={() => setWorld("mesh")} disabled={!s.mesh.open} aria-pressed={world === "mesh"}
          className={`border px-3 py-1 transition-colors disabled:opacity-35 ${world === "mesh" ? "border-rule-strong text-ink" : "border-rule text-faint hover:text-body"}`}>
          [mesh]{s.mesh.open ? "" : "_locked"}
        </button>
      </div>
    </div>
  );
}
