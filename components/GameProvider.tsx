"use client";

import { useEffect, useState } from "react";
import { boot } from "@/lib/game/store";

/* Boots the sim once: loads the v2 save (or fresh), runs bounded offline
   catch-up, starts the 10Hz loop + autosave. */

export default function GameProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [offlineSecs, setOfflineSecs] = useState(0);
  useEffect(() => {
    const { offlineSecs: s } = boot();
    setOfflineSecs(s);
    setReady(true);
  }, []);
  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
        <p className="eyebrow">booting</p>
      </div>
    );
  }
  return (
    <>
      {offlineSecs >= 10 && (
        <p className="mx-auto max-w-3xl px-5 pt-6 font-mono text-xs text-faint sm:px-6">
          // back after {Math.floor(offlineSecs / 60)}m away, caught up capped
        </p>
      )}
      {children}
    </>
  );
}
