"use client";

import { useGame, useSlowVersion } from "@/lib/game/store";
import { BENCHMARKS } from "@/lib/game/benchmarks";

/* benchmarks: fire once, pay forever. */

export default function BenchmarksPanel() {
  const s = useGame();
  useSlowVersion();
  const earned = Object.keys(s.benchmarks).length;
  const now = Date.now();
  return (
    <section id="benchmarks" className="mt-10 scroll-mt-20">
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">benchmarks</h2>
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
                  <p className="truncate font-mono text-xs text-ink">
                    {got ? b.name.toLowerCase() : "???"}{" "}
                    {got && now - (s.benchmarks[b.id] ?? 0) < 60000 && (
                      <span className="text-signal">[new]</span>
                    )}
                  </p>
                  <p className="truncate font-mono text-xs text-faint">{got ? b.desc : "locked"}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
