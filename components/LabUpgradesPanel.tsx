"use client";

import { useGame, useGameVersion, mutate } from "@/lib/game/store";
import { UPGRADES } from "@/lib/game/config.generated";
import { buyLabUpgrade } from "@/lib/game/economy";
import { fmtRevenue } from "@/lib/game/format";
import { sfxBuy } from "@/lib/game/audio";

export default function LabUpgradesPanel() {
  const s = useGame();
  useGameVersion();
  return (
    <section id="upgrades" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Lab · Upgrades</h2>
      <hr className="rule-accent mb-1" />
      <ul>
        {UPGRADES.map((u) => {
          const owned = !!s.labUpgrades[u.id];
          const afford = s.revenue.gte(u.cost);
          return (
            <li key={u.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">
                    {u.name} {owned && <span className="font-mono text-xs text-faint">· owned</span>}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-faint">{u.desc}</p>
                </div>
                <button type="button" disabled={owned || !afford}
                  onClick={() => { mutate((x) => { buyLabUpgrade(x, u.id); }); sfxBuy(); }}
                  className="shrink-0 border border-rule px-2.5 py-1.5 font-mono text-xs text-body transition-colors hover:border-accent hover:text-accent disabled:opacity-35">
                  {owned ? "Owned" : fmtRevenue(u.cost)}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
