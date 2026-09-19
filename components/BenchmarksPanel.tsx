"use client";

import { useGame, useGameVersion } from "@/lib/game/store";
import { BENCHMARKS } from "@/lib/game/benchmarks";

/* Benchmarks: each fires once, each pays forever. */

export default function BenchmarksPanel() {
  const s = useGame();
  useGameVersion();
  const earned = Object.keys(s.benchmarks).length;
  return (
    <section id="benchmarks" className="mt-10 scroll-mt-20">
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">Benchmarks</h2>
        <span className="font-mono text-[0.6875rem] tabular-nums text-ghost">{earned}/{BENCHMARKS.length}</span>
      </div>
      <hr className="rule-accent mb-1" />
      <ul>
        {BENCHMARKS.map((b) => {
          const got = !!s.benchmarks[b.id];
          return (
            <li key={b.id}>
              <div className={`row flex items-center gap-4 py-3 pl-4 pr-1 sm:pl-5 ${got ? "" : "opacity-50"}`}>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-sm text-ink">{got ? b.name : "· · ·"}</p>
                  <p className="truncate font-sans text-xs text-faint">{got ? b.desc : "Locked"}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
