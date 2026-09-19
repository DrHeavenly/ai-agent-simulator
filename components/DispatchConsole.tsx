"use client";

import { useGame, useGameVersion, mutate } from "@/lib/game/store";
import { dispatch, dispatchPower } from "@/lib/game/economy";
import { fmtRevenue } from "@/lib/game/format";
import { sfxDispatch } from "@/lib/game/audio";

/* The dispatch log: chatter feed + DISPATCH PROMPT. The Lab's watchable
   idle motion. */

const CHATTER = [
  "Runner closed 14 tickets while you blinked.",
  "Copywriter drafted replies for the whole queue.",
  "Coder shipped tooling nobody asked for, everybody uses.",
  "Researcher found a technique in a footnote.",
  "Manager recruited three Researchers before lunch.",
  "Swarm replicated. Nobody knows how many there are now.",
];

export default function DispatchConsole() {
  const s = useGame();
  useGameVersion();
  const line = CHATTER[s.totalDispatches % CHATTER.length];
  return (
    <div className="plate p-5 sm:p-6">
      <p className="eyebrow">Dispatch log</p>
      <p className="mt-2 min-h-6 font-mono text-xs leading-relaxed text-muted" aria-live="polite">
        <span className="text-faint">&gt;</span> {line}
      </p>
      <button
        type="button"
        onClick={() => {
          mutate((x) => {
            dispatch(x);
          });
          sfxDispatch();
        }}
        className="mt-4 w-full border border-rule-strong bg-sunken px-4 py-3 font-mono text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        DISPATCH PROMPT · +{fmtRevenue(dispatchPower(s))}
      </button>
    </div>
  );
}
