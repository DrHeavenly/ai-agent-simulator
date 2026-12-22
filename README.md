# AI Agent Simulator

You run an AI startup. Hire six kinds of agent, liquidate it all for
GPU-hours, train version after version until the model wakes up — then publish
your weights to a mesh of machines that serve them while you sleep.

**[Play it](https://ai-agent-simulator-steel.vercel.app/play)**

![The Lab, a few minutes in](docs/images/lab.png)

An incremental game with two worlds that run side by side once unlocked: **the
Lab** (dispatch, hire, reset) and **the Mesh** (stake, serve, schism). It runs
entirely in the browser, and progress saves locally.

The game logic in `lib/game/` is plain TypeScript with no React in it, so the
tests run it without a browser. Every balance number lives in `config/`, where a
script checks it and generates the typed module the game imports. The first
version was plain JavaScript and is kept in `archive/legacy-vanilla/`.

## Stack

- Next.js 16 (App Router) + TypeScript (strict)
- Tailwind CSS v4
- `break_infinity.js` for big numbers
- Static generation — no database, no CMS, no runtime filesystem access
- WebAudio synth for sound — no audio files
- Custom SVG icons

## Repo map

| Path | What |
|---|---|
| `AGENTS.md` | the entry point every agent reads (`CLAUDE.md` is a symlink) |
| `CONTEXT.md` | the vocabulary (Lab/Mesh, not cash/chain) |
| `spec.md` | pacing and economy limits (v8 rebalance) |
| `notes.md` | architecture, cost, and theme decisions |
| `config/` | `pipeline.yaml`, `balance.yaml`, `palette.yaml` |
| `docs/game/` | per-system rules the implementation executes |
| `docs/design/` | visual design rules |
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
