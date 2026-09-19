"use client";

import { useGame, useSlowVersion, mutate } from "@/lib/game/store";
import { FRONTIER } from "@/lib/game/config.generated";
import { canUnlockFrontier, unlockFrontier, buyFrontierModel, rackModel, unrackModel, activeEnsembles } from "@/lib/game/frontier";
import { hermesSpeedFactor, isRacked } from "@/lib/game/multipliers";
import { FrontierDevice } from "@/components/art/Devices";
import { sfxBuy, sfxBenchmark } from "@/lib/game/audio";

/* frontier rack: own 5, run 3. */

export default function FrontierPanel() {
  const s = useGame();
  useSlowVersion();
  if (!s.frontier.unlocked) {
    const can = canUnlockFrontier(s);
    return (
      <section id="frontier" className="mt-10 scroll-mt-20">
        <h2 className="eyebrow">frontier_rack</h2>
        <hr className="rule-accent mb-1" />
        <div className="plate p-6 text-center sm:p-8">
          <p className="font-mono text-lg font-bold text-ink">still theoretical</p>
          <p className="mt-2 font-mono text-xs tabular-nums text-muted">
            needs 100 sparks ({s.emergence.sparks}) + 3 emergences ({s.emergences})
          </p>
          <p className="mt-4">
            <button type="button" disabled={!can}
              onClick={() => { mutate((x) => { unlockFrontier(x); }); sfxBenchmark(); }}
              className="border border-rule-strong px-6 py-2.5 font-mono text-sm font-semibold text-ink hover:border-accent hover:text-accent disabled:opacity-35">
              open it
            </button>
          </p>
        </div>
      </section>
    );
  }
  const ensembles = activeEnsembles(s);
  return (
    <section id="frontier" className="mt-10 scroll-mt-20">
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">frontier_rack [{s.frontier.racked.length}/{FRONTIER.slots}]</h2>
        <span className="font-mono text-[0.6875rem] tabular-nums text-ghost">{s.emergence.sparks} sparks</span>
      </div>
      <hr className="rule-accent mb-1" />
      {ensembles.length > 0 && (
        <p className="border-b border-rule py-2 font-mono text-xs text-accent">
          ensemble live: {ensembles.map((e) => `${e.name} x${e.mult}`).join(", ")}
        </p>
      )}
      <ul>
        {FRONTIER.list.map((m) => {
          const owned = !!s.frontier.owned[m.id];
          const racked = isRacked(s, m.id);
          const afford = s.emergence.sparks >= m.cost;
          return (
            <li key={m.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <FrontierDevice model={m.device} size={40} className="shrink-0 opacity-80" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">
                    {m.name} <span className="font-mono text-xs text-faint">v{m.version}</span>
                    {racked && <span className="font-mono text-xs text-accent"> on</span>}
                  </p>
                  <p className="mt-0.5 font-mono text-xs leading-relaxed text-faint">{m.desc}</p>
                  {m.id === "hermes" && owned && (
                    <p className="mt-0.5 font-mono text-[0.6875rem] tabular-nums text-ghost">
                      {racked ? "live" : "preview"} x{hermesSpeedFactor(s)}
                    </p>
                  )}
                </div>
                {!owned ? (
                  <button type="button" disabled={!afford}
                    onClick={() => { mutate((x) => { buyFrontierModel(x, m.id); }); sfxBuy(); }}
                    className="shrink-0 border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">
                    {m.cost} sparks
                  </button>
                ) : (
                  <button type="button"
                    onClick={() => { mutate((x) => { if (racked) unrackModel(x, m.id); else rackModel(x, m.id); }); sfxBuy(); }}
                    className="shrink-0 border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent">
                    {racked ? "bench" : "run"}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
