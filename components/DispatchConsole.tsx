"use client";

import { useGame, useGameVersion, mutate } from "@/lib/game/store";
import { dispatch, dispatchPower } from "@/lib/game/economy";
import { fmtRevenue } from "@/lib/game/format";
import { sfxDispatch } from "@/lib/game/audio";

/* The dispatch terminal: scrolling log lines + a chunky RUN key. */

const CHATTER = [
  "runner[04] ack — 14 tickets closed",
  "copywriter[02] pushed replies for the whole queue",
  "coder[07] shipped tooling nobody specced, everybody uses",
  "researcher[01] found the technique in a footnote",
  "manager[03] hired 3 researchers before lunch",
  "swarm[+] replicated — count unknown",
];

export default function DispatchConsole() {
  const s = useGame();
  useGameVersion();
  const line = CHATTER[s.totalDispatches % CHATTER.length];
  return (
    <div className="plate p-5 sm:p-6">
      <p><span className="pill">dispatch // terminal</span></p>
      <p className="mt-3 min-h-6 font-mono text-xs leading-relaxed text-muted" aria-live="polite">
        <span className="text-signal">$</span> {line}
        <span className="text-ghost">_</span>
      </p>
      <button
        type="button"
        onClick={() => {
          mutate((x) => {
            dispatch(x);
          });
          sfxDispatch();
        }}
        className="mt-4 w-full border border-rule-strong bg-sunken px-4 py-4 font-mono text-sm font-bold tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
      >
        &#9654; RUN PROMPT · +{fmtRevenue(dispatchPower(s))}
      </button>
    </div>
  );
}
