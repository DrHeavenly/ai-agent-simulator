# AI Agent Simulator

You run an AI startup. Hire six kinds of agent, liquidate it all for
GPU-hours, train version after version until the model wakes up — then publish
your weights to a mesh of machines that serve them while you sleep.

An incremental/idle game rebuilt from the ground up as a typed Next.js app.
Two worlds run simultaneously once unlocked: **the Lab** (dispatch, hire,
reset) and **the Mesh** (stake, serve, schism). Watcher-friendly,
strategist-transparent, fully client-side.

**Status: v8 theme rebuild in progress.** Layout, doctrine, config, and shell
are done; the sim modules (`lib/game/`) port next, system by system. The
legacy vanilla build is archived, not shipped.

## Stack

- Next.js 16 (App Router) + TypeScript (strict)
- Tailwind CSS v4
- `break_infinity.js` for big numbers (same library the legacy build vendored)
- Static generation — no database, no CMS, no runtime filesystem access
- WebAudio synth for sound — no audio files
- No emoji in game chrome — authored vector devices, ours to ship

## Repo map

| Path | What |
|---|---|
| `AGENTS.md` | the entry point every agent reads (`CLAUDE.md` is a symlink) |
| `CONTEXT.md` | the vocabulary (Lab/Mesh, not cash/chain) |
| `plan.md` | what this rebuild is for; decided vs. open |
| `spec.md` | pacing and economy limits (v8 rebalance) |
| `notes.md` | architecture, cost, and theme decisions |
| `config/` | `pipeline.yaml`, `balance.yaml`, `palette.yaml` |
| `docs/game/` | per-system rules the implementation executes |
| `docs/design/` | visual doctrine (console, not forked) |
| `app/` | library (`/`) + game shell (`/play`) |
| `components/` | panels; `components/art/` holds artwork only |
| `lib/` | `lib/game/` sim + palette + preferences |
| `scripts/` | config schema check + codegen |
| `tests/` | vitest |
| `archive/legacy-vanilla/` | retired vanilla build (tag `pre-reorg`) |

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint    # tsc --noEmit
npm test        # vitest
npm run check   # config schema check
```
