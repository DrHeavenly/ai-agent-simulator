# AGENTS.md — AI Agent Simulator

Instructions for any AI agent working in this repository. Read this file, then
the list below. `CLAUDE.md` is a symlink to this file — one rulebook, not one
per vendor. Do not create per-vendor instruction files.

## What this repo is

**AI Agent Simulator** — you run an AI startup. An incremental/idle game in
the browser with two worlds that run simultaneously once unlocked:

- **The Lab** (revenue world): hire the fleet → rent the Cluster → train
  versions (each grants a capability pick) → Emergence (sparks, research
  directions, Ensembles) → the Frontier rack (own 5, run 3) → Open the Mesh.
- **The Mesh** (inference world): stake revenue, run Hosts, settle Epochs
  (with pity), collect Relics, pass Charters, survive Schisms, serve the Job
  queue — plus Trust, the longevity ladder. Fully idle by design.

The playable app is a static Next.js (App Router) site in `app/` — no
database, no CMS, no runtime filesystem access in production. Game state lives
in localStorage; balance numbers live in `config/` and are read by `lib/`,
never hard-coded in components.

This repo is a ground-up rebuild (v8 theme). The previous vanilla
`index.html` + `game.js` + `style.css` build is a **record, not rules** — it
lives in `archive/legacy-vanilla/` (revert point: git tag `pre-reorg`) and is
never a behavior source unless a doc says so. Save-key rule: `id` fields in
`config/balance.yaml` are save keys and NEVER rename; display names are free.

## Required reading (in order)

1. `CONTEXT.md` — the vocabulary; use its terms.
2. `plan.md` — what this rebuild is for and what is decided vs. open.
3. `spec.md` — the pacing and economy limits (normative where marked).
4. `notes.md` — architecture, cost, and theme decisions.
5. `docs/design/01_visual_doctrine.md` — the visual doctrine.
6. `docs/agent-memory/MEMORY.md` — owner rulings and lessons, one file per fact.
7. `docs/game/` — the per-system rules the implementation executes.

## Standing rulings

- **Simulation and rendering are separated.** `lib/game/` holds pure
  simulation; `app/` + `components/` render. Fix the layer, not the artefact.
- **Every balance constant lives in `config/`.** A literal number in a component is a bug.
- **Purchases never trigger structural rebuilds.** Rows build once per unlock
  and update in place; rebuilds happen only on genuine unlocks and world switches.
- **Sourced pacing:** spec targets are measured, not asserted. Claims ship with date + method.
- **No emoji in game chrome.** Fleet, frontier, and relic rows carry authored
  vector devices (`components/art/Devices.tsx`); worlds carry sigils.
- **Two type voices.** Journal (serif) tells the story; machine (mono) shows
  the numbers. Numbers that tick are always tabular.
- **Free tools only.** Next.js + TypeScript + Tailwind; WebAudio synth, no files; no paid APIs.
- **One rulebook.** Owner vetoes go in files the code reads, never in chat logs.
- Commits go to `main` only when asked; solo repo, do not branch.

## Skills

Every skill is a plain file at `.agents/skills/<name>/SKILL.md` — mirrored at
`.claude/skills` for agent parity. The repo's own skills: `handoff`
(session handoff in `temp/HANDOFF.md`), `internet-writer` (the voice for
every player-facing string — see below).

## Voice

Player-facing copy follows `.agents/skills/internet-writer/SKILL.md`: the
console talks like the night-shift operator who runs it. Lowercase-first,
plain sentences, no full stops on terminal lines, specifics over hype, one
thought per line, stop when it's said. Check every string against
`writer/references/tells.md` in the custom-skills folder — no negative
parallelism, no announcements, no sign-offs, no dash-joined clauses, no
coined labels. Numbers and mechanics stay exact; only the words change.

## Where things live

| Path | What |
|---|---|
| `CONTEXT.md`, `plan.md`, `spec.md`, `notes.md` | vocabulary; rebuild plan; pacing limits; cost/theme decisions |
| `docs/game/` | per-system rules (lab, resets, frontier, mesh, roadmap, audio) |
| `docs/design/` | visual doctrine (console, not forked) |
| `docs/agent-memory/` | owner rulings and lessons |
| `config/` | `pipeline.yaml`, `balance.yaml`, `palette.yaml` |
| `app/` | pages (`layout.tsx`, `page.tsx` library, `play/` shell) |
| `components/` | `Header`, `Footer`; `components/art/` holds artwork only |
| `lib/` | `lib/game/` sim + palette + preferences |
| `content/`, `assets/` | copy ledgers; static art sources |
| `scripts/` | `sync-config.mjs` schema check + codegen |
| `tests/` | vitest — `npm test` |
| `output/` | generated artifacts (gitignored) |
| `experiments/` | prototypes, never shipped |
| `checklist/` | open work only |
| `archive/legacy-vanilla/` | retired vanilla build (record, not rules) |

## Working here

- Say what you are about to do, then do it; report what actually happened.
- Write only what outlives the session; a finished note is deleted or corrected.
- Hand off in `temp/HANDOFF.md`, one slot, overwritten.
- Measure before concluding; write findings with their date and n.
- After touching `scripts/`, run `npm run check` and `npm test`.
- `npm run lint` is `tsc --noEmit`; `npm test` is vitest.
