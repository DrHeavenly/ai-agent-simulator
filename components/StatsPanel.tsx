"use client";

import { useState } from "react";
import { useGame, useSlowVersion, resetGame, exportGame, importGame } from "@/lib/game/store";
import { setSoundOn, useSoundOn, setWorld } from "@/lib/preferences";
import { fmtRevenue, fmtInference, fmt } from "@/lib/game/format";
import { revenuePerSecond, inferencePerSecond } from "@/lib/game/economy";
import { upgradeAllMult, computeMult, versionMult, benchmarkMult, emergenceMult, ensembleMult, globalMult, trustMult } from "@/lib/game/multipliers";

/* stats: every factor, nothing hidden. */

export default function StatsPanel() {
  const s = useGame();
  useSlowVersion();
  const soundOn = useSoundOn();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section id="stats" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">stats</h2>
      <hr className="rule-accent mb-1" />
      <div className="plate p-5 font-mono text-xs tabular-nums text-muted sm:p-6">
        <p>revenue {fmtRevenue(s.revenue)} · {fmtRevenue(revenuePerSecond(s))}/sec</p>
        <p>inference {fmtInference(s.mesh.inference)} · {fmtInference(inferencePerSecond(s))}/sec</p>
        <p className="mt-2">upgrades ×{upgradeAllMult(s)} · cluster {fmt(computeMult(s))} · versions {fmt(versionMult(s))}</p>
        <p>benchmarks ×{benchmarkMult(s).toFixed(3)} · emergence {fmt(emergenceMult(s))} · ensembles {fmt(ensembleMult(s))} · trust {fmt(trustMult(s))}</p>
        <p className="mt-1 text-accent">TOTAL {fmt(globalMult(s))}</p>
        <p className="mt-2">clusters {s.stats.clusters} · trains {s.stats.trains} · emergences {s.emergences} · epochs {s.mesh.epochsSettled} · schisms {s.mesh.schisms}</p>
        <p>playtime {Math.floor(s.stats.playtime / 60)}m · dispatches {s.totalDispatches}</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
        <button type="button" onClick={() => setSoundOn(!soundOn)} className="border border-rule px-3 py-1.5 text-body hover:border-accent hover:text-accent">
          sound {soundOn ? "on" : "off"}
        </button>
        <button type="button" onClick={() => { setWorld("lab"); }} className="border border-rule px-3 py-1.5 text-body hover:border-accent hover:text-accent">lab view</button>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(exportGame()).then(() => setMsg("copied, stash it somewhere safe")); }} className="border border-rule px-3 py-1.5 text-body hover:border-accent hover:text-accent">export</button>
        <button type="button" onClick={() => { if (importGame(code)) setMsg("imported"); else setMsg("didnt parse, nothing changed"); }} className="border border-rule px-3 py-1.5 text-body hover:border-accent hover:text-accent">import</button>
        <button type="button" onClick={() => { if (confirm("wipe everything and start over?")) resetGame(); }} className="border border-rule px-3 py-1.5 text-crimson hover:border-crimson">wipe all</button>
      </div>
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste a save code…" spellCheck={false}
        className="mt-2 w-full border border-rule bg-sunken px-3 py-2 font-mono text-xs text-body placeholder:text-ghost" aria-label="save code" />
      {msg && <p className="mt-1 font-mono text-xs text-faint">{msg}</p>}
    </section>
  );
}
