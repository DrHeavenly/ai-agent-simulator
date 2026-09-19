"use client";

import { useGame, useGameVersion, mutate } from "@/lib/game/store";
import { TIERS } from "@/lib/game/config.generated";
import { buyAgent, agentCost, agentCostN, agentMaxAffordable } from "@/lib/game/economy";
import { agentMult } from "@/lib/game/multipliers";
import { fmtRevenue } from "@/lib/game/format";
import { AgentDevice } from "@/components/art/Devices";
import { sfxBuy } from "@/lib/game/audio";

/* The hiring console: six agent rows, hairline-separated, updating in place.
   Rows unlock as the previous agent is hired. */

export default function FleetPanel() {
  const s = useGame();
  useGameVersion();
  const visible = TIERS.map((_, i) => i === 0 || s.fleet[i - 1].purchased >= 1);
  return (
    <section id="fleet" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Lab · Fleet</h2>
      <hr className="rule-accent mb-1" />
      <ul>
        {TIERS.map((t, i) => {
          if (!visible[i]) return null;
          const rec = s.fleet[i];
          const cost1 = agentCost(i, rec.purchased, s);
          const max = agentMaxAffordable(s, i);
          const afford1 = s.revenue.gte(cost1);
          const toMilestone = 25 - (rec.purchased % 25);
          return (
            <li key={t.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <AgentDevice agent={t.device} size={40} className="shrink-0 opacity-80" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">
                    {t.name} <span className="font-mono text-xs tabular-nums text-faint">×{rec.purchased}</span>
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-faint">{t.desc}</p>
                  <p className="mt-0.5 font-mono text-[0.6875rem] tabular-nums text-ghost">
                    {fmtRevenue(agentMult(s, i))}/s each · {toMilestone} to ×2 · {fmtRevenue(cost1)} each
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button type="button" disabled={!afford1}
                    onClick={() => { mutate((x) => { buyAgent(x, i, 1); }); sfxBuy(); }}
                    className="border border-rule px-2.5 py-1.5 font-mono text-xs text-body transition-colors hover:border-accent hover:text-accent disabled:opacity-35">
                    +1
                  </button>
                  <button type="button" disabled={max <= 0}
                    onClick={() => { mutate((x) => { buyAgent(x, i, "max"); }); sfxBuy(); }}
                    className="border border-rule px-2.5 py-1.5 font-mono text-xs text-body transition-colors hover:border-accent hover:text-accent disabled:opacity-35">
                    Max{max > 0 ? ` ${max}` : ""} · {fmtRevenue(agentCostN(s, i, rec.purchased, Math.max(0, max)))}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
