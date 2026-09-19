"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/lib/game/store";
import { BENCHMARKS } from "@/lib/game/benchmarks";

/* benchmark toasts: slide in, hold, fade. max 3, reduced-motion safe. */

interface Toast {
  id: string;
  name: string;
  at: number;
}

export default function Toasts() {
  const s = useGame();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const seen = useRef<Set<string>>(new Set());
  useEffect(() => {
    const fresh: Toast[] = [];
    for (const id of Object.keys(s.benchmarks)) {
      if (seen.current.has(id)) continue;
      seen.current.add(id);
      const b = BENCHMARKS.find((x) => x.id === id);
      if (b) fresh.push({ id, name: b.name, at: Date.now() });
    }
    if (fresh.length) {
      setToasts((prev) => [...fresh, ...prev].slice(0, 3));
      const t = setTimeout(() => {
        setToasts((prev) => prev.filter((x) => Date.now() - x.at < 4500));
      }, 4600);
      return () => clearTimeout(t);
    }
  }, [s.benchmarks]);
  if (!toasts.length) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-50 flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id + t.at} className="toast-in border border-rule-strong bg-raised px-4 py-2.5 font-mono text-xs text-ink shadow-2xl shadow-black/60">
          <span className="text-signal">[+]</span> {t.name} <span className="text-faint">// benchmark, pays forever</span>
        </div>
      ))}
    </div>
  );
}
