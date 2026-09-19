"use client";

import { useGame, useSlowVersion, mutate } from "@/lib/game/store";
import { CLUSTER, TRAIN, EMERGENCE } from "@/lib/game/config.generated";
import {
  clusterGain, doCluster, canTrain, doTrain, trainRequirement,
  canEmerge, doEmergence, emergenceSparks, buyClusterShop, buyResearch,
  capabilityPairForLevel,
  clusterNextCost,
} from "@/lib/game/resets";
import { fmt, fmtRevenue } from "@/lib/game/format";
import { sfxBuy, sfxBenchmark } from "@/lib/game/audio";

/* reset plates: one per layer, centered. */

function Hero({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">{eyebrow}</h2>
      <hr className="rule-accent mb-1" />
      <div className="plate p-6 text-center sm:p-8">
        <p className="font-mono text-lg font-bold text-ink">{title}</p>
        <div className="mt-4 space-y-3">{children}</div>
      </div>
    </section>
  );
}

export function ClusterPanel() {
  const s = useGame();
  useSlowVersion();
  const gain = clusterGain(s);
  const ready = gain.gt(0);
  return (
    <div id="cluster" className="scroll-mt-20">
    <Hero eyebrow="lab // cluster" title="sell the company, rent the gpus">
      <p className="font-mono text-xs tabular-nums text-muted">
        gain now +{fmt(gain)} compute · holds {fmt(s.compute.points)} · cycle {fmt(s.compute.cycleEarned)} · next +1 at {fmtRevenue(clusterNextCost(s))}
      </p>
      <p>
        <button type="button" disabled={!ready}
          onClick={() => { mutate((x) => { doCluster(x); }); sfxBenchmark(); }}
          className="border border-rule-strong px-6 py-2.5 font-mono text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-35">
          {ready ? `rent it // +${fmt(gain)}` : `needs ${fmtRevenue(CLUSTER.unlockRevenue)} this run`}
        </button>
      </p>
      <div className="mx-auto max-w-md text-left">
        {CLUSTER.shop.map((item) => {
          const owned = !!s.compute.shop[item.id];
          const afford = s.compute.points.gte(item.cost);
          return (
            <div key={item.id} className="row flex items-center gap-3 py-2.5 pl-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-xs text-body">{item.name} {owned && <span className="font-mono text-xs text-faint">ok</span>}</p>
                <p className="truncate font-mono text-xs text-faint">{item.desc}</p>
              </div>
              <button type="button" disabled={owned || !afford}
                onClick={() => { mutate((x) => { buyClusterShop(x, item.id); }); sfxBuy(); }}
                className="shrink-0 border border-rule px-2 py-1 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">
                {owned ? "Hired" : `${item.cost} compute`}
              </button>
            </div>
          );
        })}
      </div>
      <p className="font-mono text-xs text-faint">// founders toolkit: priciest upgrade survives</p>
    </Hero>
    </div>
  );
}

export function TrainPanel() {
  const s = useGame();
  useSlowVersion();
  const ready = canTrain(s);
  const req = trainRequirement(s, s.train.level);
  const pairIdx = capabilityPairForLevel(s.train.level);
  const pair = TRAIN.capabilities[pairIdx];
  return (
    <div id="train" className="scroll-mt-20">
    <Hero eyebrow="lab // train" title={`v${s.train.level} -> v${s.train.level + 1}`}>
      <p className="font-mono text-xs tabular-nums text-muted">
        needs a record run, {fmt(req)} or better (best {fmt(s.compute.bestGain)})
      </p>
      {s.train.capabilities.length > 0 && (
        <p className="font-mono text-xs text-faint">// has: {s.train.capabilities.join(", ")}</p>
      )}
      <p className="font-mono text-xs text-muted">// pick one, keeps forever:</p>
      <div className="flex flex-col justify-center gap-2 sm:flex-row">
        {[pair.a, pair.b].map((c: { id: string; name: string; desc: string }) => (
          <button key={c.id} type="button" disabled={!ready}
            onClick={() => { mutate((x) => { doTrain(x, c.id); }); sfxBenchmark(); }}
            className="border border-rule px-4 py-2 text-left transition-colors hover:border-accent disabled:opacity-35">
            <span className="block font-mono text-xs font-semibold text-ink">{c.name}</span>
            <span className="block font-mono text-xs text-faint">{c.desc}</span>
          </button>
        ))}
      </div>
    </Hero>
    </div>
  );
}

export function EmergencePanel() {
  const s = useGame();
  useSlowVersion();
  const ready = canEmerge(s);
  return (
    <div id="emergence" className="scroll-mt-20">
    <Hero eyebrow="lab // emergence" title={`${s.emergences} emergences, ${s.emergence.sparks} sparks`}>
      <p className="font-mono text-xs tabular-nums text-muted">
        {ready ? `emerging pays +${emergenceSparks(s.train.level)} sparks` : `needs v${EMERGENCE.unlockModelLevel}, on v${s.train.level}`}
      </p>
      <p>
        <button type="button" disabled={!ready}
          onClick={() => { mutate((x) => { doEmergence(x); }); sfxBenchmark(); }}
          className="border border-rule-strong px-6 py-2.5 font-mono text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-35">
          run it
        </button>
      </p>
      <div className="mx-auto max-w-md text-left">
        {EMERGENCE.shop.map((item) => {
          const owned = !!s.emergence.research[item.id];
          const afford = s.emergence.sparks >= item.cost;
          return (
            <div key={item.id} className="row flex items-center gap-3 py-2.5 pl-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-xs text-body">{item.name} {owned && <span className="font-mono text-xs text-faint">kept</span>}</p>
                <p className="truncate font-mono text-xs text-faint">{item.desc}</p>
              </div>
              <button type="button" disabled={owned || !afford}
                onClick={() => { mutate((x) => { buyResearch(x, item.id); }); sfxBuy(); }}
                className="shrink-0 border border-rule px-2 py-1 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">
                {owned ? "Forever" : `${item.cost} sparks`}
              </button>
            </div>
          );
        })}
      </div>
    </Hero>
    </div>
  );
}
