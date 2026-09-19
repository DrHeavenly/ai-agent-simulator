import Link from "next/link";
import { WorldSigil } from "@/components/art/Sigil";
import { AgentDevice, FrontierDevice, RelicDevice } from "@/components/art/Devices";

/* Boot screen: fleet roster, reset sequence, frontier units, vault preview.
   Console chrome throughout — mono labels, // eyebrows, cut-corner CTA. */

const FLEET = [
  { href: "/play#fleet", device: "runner", name: "runner", desc: "answers tickets for pennies, hire first" },
  { href: "/play#fleet", device: "copywriter", name: "copywriter", desc: "writes what the runners say" },
  { href: "/play#fleet", device: "coder", name: "coder", desc: "builds the copywriters tooling" },
  { href: "/play#fleet", device: "researcher", name: "researcher", desc: "finds stuff in papers the coders use" },
  { href: "/play#fleet", device: "manager", name: "manager", desc: "hires researchers" },
  { href: "/play#fleet", device: "swarm", name: "swarm", desc: "managers that make more managers" },
];

const RESETS = [
  { href: "/play#cluster", glyph: "[#]", name: "cluster", desc: "sell the company, rent gpus (needs $2.50Q this run)" },
  { href: "/play#train", glyph: "[v]", name: "train", desc: "record runs become datasets, versions grant picks" },
  { href: "/play#emergence", glyph: "[*]", name: "emergence", desc: "needs v8, pays sparks = (level-7)^2" },
  { href: "/play#frontier", glyph: "[=]", name: "frontier_rack", desc: "own 5, run 3, pairs go ensemble" },
  { href: "/play#mesh-gateway", glyph: "[@]", name: "open_mesh", desc: "second world, nothing resets" },
];

const FRONTIER = [
  { model: "vulcan", name: "vulcan", desc: "runs the early game for you" },
  { model: "mercury", name: "mercury", desc: "all revenue ^1.05 then x1e6" },
  { model: "apollo", name: "apollo", desc: "inference x25, you need this one" },
  { model: "hermes", name: "hermes", desc: "game runs faster, capped x1024" },
  { model: "blackhole", name: "blackhole", desc: "all income ^0.5, opens last stage" },
];

const MESH_OPS = [
  { href: "/play#hosts", glyph: "[+]", name: "hosts", desc: "someones closet server to a whole region" },
  { href: "/play#charters", glyph: "[=]", name: "charters", desc: "governance votes, lifetime-gated" },
  { href: "/play#jobs", glyph: "[>]", name: "job_queue", desc: "serve jobs, priority pays 3x" },
  { href: "/play#schism", glyph: "[x]", name: "schism", desc: "hosts+charters go, doctrines stay" },
];

const RELICS = [
  { relic: "genesisweights", name: "genesis_weights", desc: "checkpoint zero, still warm, x1.5" },
  { relic: "deadapikey", name: "dead_api_key", desc: "revoked everywhere, worth everything, x2" },
  { relic: "mergeconflict", name: "merge_conflict", desc: "one diff split the mesh, x1.5" },
  { relic: "devnullcoin", name: "devnull_coin", desc: "routed to nowhere, on purpose, x2.5" },
];

export default function LibraryPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 font-mono sm:px-6">
      <header className="relative pt-14 pb-12 text-center sm:pt-20">
        <WorldSigil world="lab" size={140} className="mx-auto opacity-80 sm:size-[168px]" />
        <p className="mt-6"><span className="pill">ai_agent_sim // v2.0 // online</span></p>
        <h1 className="mx-auto mt-4 max-w-[20ch] font-mono text-3xl font-bold leading-tight text-ink sm:text-4xl">
          AI_AGENT_SIM
        </h1>
        <p className="mx-auto mt-3 max-w-[44ch] font-mono text-xs leading-relaxed text-muted">
          you run an AI startup. hire the fleet. rent the GPUs.
          train until it wakes up. publish your weights to the mesh.
        </p>
        <p className="mx-auto mt-6">
          <Link href="/play" className="inline-block border border-rule-strong bg-raised px-8 py-3 font-mono text-sm font-bold tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent">
            &#9654; BOOT LAB
          </Link>
        </p>
      </header>

      <section className="mt-14">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">fleet_roster</h2>
          <span className="font-mono text-[0.6875rem] tracking-wide text-ghost">6 units</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {FLEET.map((a) => (
            <li key={a.name}>
              <Link href={a.href} className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:gap-5 sm:pl-5">
                <AgentDevice agent={a.device} size={40} className="shrink-0 opacity-70 transition-opacity duration-200 group-hover:opacity-100" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm font-semibold text-ink">{a.name}</span>
                  <span className="mt-0.5 block truncate font-mono text-xs text-faint">// {a.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">reset_sequence</h2>
          <span className="font-mono text-[0.6875rem] tracking-wide text-ghost">5 ops</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {RESETS.map((r) => (
            <li key={r.name}>
              <Link href={r.href} className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <span aria-hidden="true" className="shrink-0 font-mono text-sm text-faint transition-colors duration-200 group-hover:text-accent">{r.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm font-semibold text-ink">{r.name}</span>
                  <span className="mt-0.5 block truncate font-mono text-xs text-faint">// {r.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">mesh_ops</h2>
          <span className="font-mono text-[0.6875rem] tracking-wide text-ghost">4 ops</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {MESH_OPS.map((r) => (
            <li key={r.name}>
              <Link href={r.href} className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <span aria-hidden="true" className="shrink-0 font-mono text-sm text-faint transition-colors duration-200 group-hover:text-accent">{r.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm font-semibold text-ink">{r.name}</span>
                  <span className="mt-0.5 block truncate font-mono text-xs text-faint">// {r.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">frontier_units</h2>
          <span className="font-mono text-[0.6875rem] tracking-wide text-ghost">own 5 · run 3</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {FRONTIER.map((f) => (
            <li key={f.model}>
              <Link href="/play#frontier" className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <FrontierDevice model={f.model} size={36} className="shrink-0 opacity-60 transition-opacity duration-200 group-hover:opacity-95" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm font-semibold text-ink">{f.name}</span>
                  <span className="mt-0.5 block truncate font-mono text-xs text-faint">// {f.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">vault_preview</h2>
          <Link href="/play#relics" className="tap font-mono text-[0.6875rem] tracking-wide text-ghost transition-colors hover:text-muted">all_relics →</Link>
        </div>
        <hr className="rule-accent mb-1" />
        <p className="py-4 font-mono text-xs leading-relaxed text-faint">
          // 8 relics, never reset — not even by a schism.
        </p>
        <ul>
          {RELICS.map((r) => (
            <li key={r.relic}>
              <Link href="/play#relics" className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <RelicDevice relic={r.relic} size={36} className="shrink-0 opacity-60 transition-opacity duration-200 group-hover:opacity-95" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm text-ink">{r.name}</span>
                  <span className="mt-0.5 block truncate font-mono text-xs text-faint">// {r.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
