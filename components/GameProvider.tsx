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
        <p className="eyebrow">Booting the lab</p>
      </div>
    );
  }
  void offlineSecs;
  return <>{children}</>;
}
