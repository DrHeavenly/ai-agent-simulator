"use client";

import { useGame, useGameVersion, mutate } from "@/lib/game/store";
import { HOSTS, CHARTERS, RELICS } from "@/lib/game/config.generated";
import { canOpenMesh, doOpenMesh, meshUnlockSeen } from "@/lib/game/resets";
import {
  buyHost, hostCost, hostCostN, hostMaxAffordable, hostGateMet,
  buyCharter, charterCost, charterGateMet, epochInterval, epochRewardPreview,
  serveJob, stakeRevenue, canSchism, doSchism, currentSchismPair, schismRequirement,
} from "@/lib/game/mesh";
import { trustMult } from "@/lib/game/multipliers";
import { fmtRevenue, fmtInference, fmt } from "@/lib/game/format";
import { dec } from "@/lib/game/decimal";
import { RelicDevice } from "@/components/art/Devices";
import { sfxBuy, sfxBenchmark, sfxEpoch } from "@/lib/game/audio";

export function MeshGatewayPanel() {
  const s = useGame();
  useGameVersion();
  if (s.mesh.open) return null;
  const seen = s.mesh.seen || meshUnlockSeen(s);
  return (
    <section id="mesh-gateway" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Mesh · Gateway</h2>
      <hr className="rule-accent mb-1" />
      <div className="plate p-6 text-center sm:p-8">
        <p className="font-mono text-lg font-bold text-ink">Publish your weights</p>
        <p className="mx-auto mt-2 max-w-md font-mono text-xs leading-relaxed text-muted">
          A decentralized mesh of machines will serve your model while you sleep.
          Nothing resets. Both worlds run from then on.
        </p>
        <p className="mt-3 font-mono text-xs tabular-nums text-muted">
          {seen ? "The mesh is listening — open it." : `Needs ${fmtRevenue(dec("1e1000"))} revenue this run`}
        </p>
        <p className="mt-4">
          <button type="button" disabled={!seen && !canOpenMesh(s)}
            onClick={() => { mutate((x) => { if (!x.mesh.seen) x.mesh.seen = true; doOpenMesh(x); }); sfxBenchmark(); }}
            className="border border-rule-strong px-6 py-2.5 font-mono text-sm font-semibold text-ink hover:border-accent hover:text-accent disabled:opacity-35">
            OPEN THE MESH
          </button>
        </p>
      </div>
    </section>
  );
}

export function HostsPanel() {
  const s = useGame();
  useGameVersion();
  if (!s.mesh.open) return null;
  return (
    <section id="hosts" className="mt-10 scroll-mt-20">
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">Mesh · Hosts</h2>
        <span className="font-mono text-[0.6875rem] tabular-nums text-ghost">
          epoch {fmt(epochInterval(s))}s · next burst {fmtInference(epochRewardPreview(s))}
        </span>
      </div>
      <hr className="rule-accent mb-1" />
      <div className="row flex items-center gap-4 py-3 pl-4 pr-1 sm:pl-5">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-body">Stake revenue → {fmtRevenue(s.revenue)} available</p>
          <p className="font-mono text-[0.6875rem] tabular-nums text-ghost">one-way · never reset · trust {fmt(trustMult(s))}</p>
        </div>
        <button type="button" disabled={s.revenue.lte(0)}
          onClick={() => { mutate((x) => { stakeRevenue(x); }); sfxBuy(); }}
          className="shrink-0 border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">
          STAKE ALL
        </button>
      </div>
      <ul>
        {HOSTS.map((h, i) => {
          const rec = s.mesh.hosts[i];
          const gate = hostGateMet(s, i);
          const cost1 = hostCost(s, i, rec.purchased);
          const max = hostMaxAffordable(s, i);
          const wallet = h.currency === "token" ? s.mesh.inference : s.mesh.staked;
          const afford1 = gate && wallet.gte(cost1);
          return (
            <li key={h.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">
                    {h.name} <span className="font-mono text-xs tabular-nums text-faint">×{rec.purchased}</span>
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-faint">{h.desc}</p>
                  <p className="mt-0.5 font-mono text-[0.6875rem] tabular-nums text-ghost">
                    {!gate ? `needs ${fmtInference(h.lifetimeTokensGate ?? 0)} lifetime` : `${h.currency === "token" ? "◈" : "$"} ${fmt(cost1)} each`}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button type="button" disabled={!afford1}
                    onClick={() => { mutate((x) => { buyHost(x, i, 1); }); sfxBuy(); }}
                    className="border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">+1</button>
                  <button type="button" disabled={max <= 0}
                    onClick={() => { mutate((x) => { buyHost(x, i, "max"); }); sfxBuy(); }}
                    className="border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">Max{max > 0 ? ` ${max}` : ""}</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="py-2 font-mono text-[0.6875rem] tabular-nums text-ghost">dry epochs {s.mesh.dryEpochs}/24 · epochs settled {s.mesh.epochsSettled}</p>
    </section>
  );
}

export function ChartersPanel() {
  const s = useGame();
  useGameVersion();
  if (!s.mesh.open) return null;
  return (
    <section id="charters" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Mesh · Charters</h2>
      <hr className="rule-accent mb-1" />
      <ul>
        {CHARTERS.map((c) => {
          const owned = !!s.mesh.charters[c.id];
          const gate = charterGateMet(s, c.id);
          const cost = charterCost(s, c.id);
          const afford = gate && s.mesh.inference.gte(cost);
          return (
            <li key={c.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">{c.name} {owned && <span className="font-mono text-xs text-faint">· passed</span>}</p>
                  <p className="mt-0.5 truncate font-mono text-xs text-faint">{c.desc}</p>
                </div>
                <button type="button" disabled={owned || !afford}
                  onClick={() => { mutate((x) => { buyCharter(x, c.id); }); sfxBuy(); }}
                  className="shrink-0 border border-rule px-2.5 py-1.5 font-mono text-xs text-body hover:border-accent hover:text-accent disabled:opacity-35">
                  {owned ? "Passed" : !gate ? `${fmtInference(c.lifetimeTokensGate ?? 0)}` : fmtInference(cost)}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function JobsPanel() {
  const s = useGame();
  useGameVersion();
  if (!s.mesh.open) return null;
  return (
    <section id="jobs" className="mt-10 scroll-mt-20">
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">Mesh · Job queue — serve, don't click</h2>
        <span className="font-mono text-[0.6875rem] tabular-nums text-ghost">{s.mesh.jobs.length}/8 pending</span>
      </div>
      <hr className="rule-accent mb-1" />
      {s.mesh.jobs.length === 0 ? (
        <p className="border-y border-rule py-4 font-sans text-sm text-faint">No jobs pending. The mesh hums.</p>
      ) : (
        <div className="flex flex-wrap gap-2 border-y border-rule py-4">
          {s.mesh.jobs.map((j) => (
            <button key={j.id} type="button"
              onClick={() => { mutate((x) => { serveJob(x, j.id); }); sfxEpoch(); }}
              className={`border px-3 py-2 font-mono text-xs transition-colors hover:border-accent hover:text-accent ${j.priority ? "border-ember text-ember" : "border-rule text-body"}`}>
              {j.priority ? "★ priority" : "serve"} #{j.id}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function RelicsPanel() {
  const s = useGame();
  useGameVersion();
  if (!s.mesh.open) return null;
  return (
    <section id="relics" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Mesh · Relic vault</h2>
      <hr className="rule-accent mb-1" />
      <ul>
        {RELICS.map((r) => {
          const owned = !!s.mesh.relics[r.id];
          return (
            <li key={r.id}>
              <div className="row flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <RelicDevice relic={r.device} size={38} className={`shrink-0 ${owned ? "opacity-90" : "opacity-25"}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-ink">{owned ? r.name : "· · ·"}</p>
                  <p className="mt-0.5 truncate font-mono text-xs italic text-faint">{owned ? r.flavor : "Undiscovered — epochs may pay history."}</p>
                </div>
                {owned && <span className="shrink-0 font-mono text-xs tabular-nums text-faint">×{r.mult}</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function SchismPanel() {
  const s = useGame();
  useGameVersion();
  if (!s.mesh.open) return null;
  const ready = canSchism(s);
  const pair = currentSchismPair(s);
  const req = schismRequirement(s);
  return (
    <section id="schism" className="mt-10 scroll-mt-20">
      <h2 className="eyebrow">Mesh · Schism — {s.mesh.schisms} so far</h2>
      <hr className="rule-accent mb-1" />
      <div className="plate p-6 text-center sm:p-8">
        <p className="font-mono text-xs leading-relaxed text-muted">
          Reset Hosts + Charters. Keep Staked, relics, trust, and every doctrine.
          The choice IS the reward.
        </p>
        <p className="mt-2 font-mono text-xs tabular-nums text-muted">
          Needs {fmtInference(req)} lifetime ({fmtInference(s.mesh.lifetimeInference)})
        </p>
        <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
          {pair.map((d) => (
            <button key={d.id} type="button" disabled={!ready}
              onClick={() => { mutate((x) => { doSchism(x, d.id); }); sfxBenchmark(); }}
              className="border border-rule px-4 py-2 text-left transition-colors hover:border-accent disabled:opacity-35">
              <span className="block font-mono text-xs font-semibold text-ink">{d.name}</span>
              <span className="block font-mono text-xs text-faint">{d.desc}</span>
            </button>
          ))}
        </div>
        {s.mesh.doctrines.length > 0 && (
          <p className="mt-3 font-mono text-xs text-faint">Doctrines: {s.mesh.doctrines.join(" · ")}</p>
        )}
      </div>
    </section>
  );
}

void hostCostN;
