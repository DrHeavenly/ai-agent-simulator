import Link from "next/link";
import { WorldSigil } from "@/components/art/Sigil";
import { AgentDevice, FrontierDevice, RelicDevice } from "@/components/art/Devices";

/* The library plate: the Lab's fleet, the Frontier rack, and the Mesh — one
   shelf each. Rows carry authored devices in the fiction's colours; the
   chrome around them stays achromatic. */

const FLEET = [
  { href: "/play#fleet", device: "runner", name: "Runner", desc: "Triages tickets — the first hire" },
  { href: "/play#fleet", device: "copywriter", name: "Copywriter", desc: "Drafts the Runners' replies" },
  { href: "/play#fleet", device: "coder", name: "Coder", desc: "Ships the Copywriters' tooling" },
  { href: "/play#fleet", device: "researcher", name: "Researcher", desc: "Finds the Coders' techniques" },
  { href: "/play#fleet", device: "manager", name: "Manager", desc: "Recruits Researchers" },
  { href: "/play#fleet", device: "swarm", name: "Swarm", desc: "Self-replicating Managers" },
];

const RESETS = [
  { href: "/play#cluster", glyph: "◈", name: "Cluster", desc: "Rent the GPUs — liquidate the business into compute" },
  { href: "/play#train", glyph: "⬢", name: "Train", desc: "Ship the model — record runs become datasets, versions grant capabilities" },
  { href: "/play#emergence", glyph: "✦", name: "Emergence", desc: "The model improves itself — sparks, forever" },
  { href: "/play#frontier", glyph: "⬣", name: "Frontier rack", desc: "Own five breakthroughs, run three — pairs form Ensembles" },
  { href: "/play#mesh", glyph: "◉", name: "Open the Mesh", desc: "Publish your weights — a second world, nothing wiped" },
];

const FRONTIER = [
  { model: "vulcan", name: "Vulcan" },
  { model: "mercury", name: "Mercury" },
  { model: "apollo", name: "Apollo" },
  { model: "hermes", name: "Hermes" },
  { model: "blackhole", name: "BlackHole" },
];

const RELICS = [
  { relic: "genesisweights", name: "Genesis Weights" },
  { relic: "deadapikey", name: "Dead API Key" },
  { relic: "mergeconflict", name: "Merge Conflict" },
  { relic: "devnullcoin", name: "/dev/null Coin" },
];

export default function LibraryPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      <header className="relative pt-14 pb-12 text-center sm:pt-20">
        <WorldSigil world="lab" size={168} className="mx-auto opacity-55 sm:size-[200px]" />
        <p className="eyebrow mt-8">You run an AI startup</p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2rem] leading-[1.15] text-ink sm:text-[2.75rem]">
          AI Agent Simulator
          <span className="mt-1 block font-serif text-lg font-normal italic text-muted sm:text-xl">
            Hire the fleet. Rent the GPUs. Open the mesh.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-pretty font-sans text-sm leading-relaxed text-muted">
          Dispatch prompts, hire six kinds of agent, liquidate it all for
          GPU-hours, train version after version until the model wakes up —
          then publish your weights to a mesh of machines that serve them
          while you sleep. Fully client-side; your save never leaves the browser.
        </p>
        <p className="mx-auto mt-6">
          <Link href="/play" className="inline-block border border-rule-strong bg-raised px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent">
            Open the lab →
          </Link>
        </p>
      </header>

      <section className="mt-14">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">The fleet</h2>
          <span className="font-sans text-[0.6875rem] tracking-wide text-ghost">{FLEET.length} agents</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {FLEET.map((a) => (
            <li key={a.name}>
              <Link href={a.href} className="row group flex items-center gap-4 py-5 pl-4 pr-1 sm:gap-5 sm:pl-5">
                <AgentDevice agent={a.device} size={44} className="shrink-0 opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-lg text-ink sm:text-xl">{a.name}</span>
                  <span className="mt-0.5 block truncate font-sans text-xs text-faint">{a.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">How the company ends, four times</h2>
          <span className="font-sans text-[0.6875rem] tracking-wide text-ghost">{RESETS.length} resets</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {RESETS.map((r) => (
            <li key={r.name}>
              <Link href={r.href} className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <span aria-hidden="true" className="shrink-0 font-mono text-xl text-faint transition-colors duration-200 group-hover:text-accent">{r.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-base text-ink">{r.name}</span>
                  <span className="mt-0.5 block truncate font-sans text-xs text-faint">{r.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">The Frontier five</h2>
          <span className="font-sans text-[0.6875rem] tracking-wide text-ghost">own 5 · run 3</span>
        </div>
        <hr className="rule-accent mb-1" />
        <ul>
          {FRONTIER.map((f) => (
            <li key={f.model}>
              <Link href="/play#frontier" className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <FrontierDevice model={f.model} size={38} className="shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-base text-ink">{f.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">From the Mesh's history</h2>
          <Link href="/play#relics" className="tap font-sans text-[0.6875rem] tracking-wide text-ghost transition-colors hover:text-muted">All relics →</Link>
        </div>
        <hr className="rule-accent mb-1" />
        <p className="py-4 font-sans text-sm leading-relaxed text-faint">
          Eight relics, never reset — not even by a schism. Epochs stay worth
          watching because any one might pay history.
        </p>
        <ul>
          {RELICS.map((r) => (
            <li key={r.relic}>
              <Link href="/play#relics" className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5">
                <RelicDevice relic={r.relic} size={38} className="shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-base text-ink">{r.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
