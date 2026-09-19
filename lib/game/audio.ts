/* WebAudio synth, no files. Two gain stages: fixed low master + instant
   mute. Frequencies live in config/pipeline.yaml (MASTER_GAIN generated). */

import { MASTER_GAIN } from "./config.generated";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;

export function setMuted(m: boolean): void {
  muted = m;
  if (master && ctx) master.gain.setValueAtTime(m ? 0 : MASTER_GAIN, ctx.currentTime);
}

export function ensureAudio(): void {
  if (typeof window === "undefined" || ctx) return;
  try {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : MASTER_GAIN;
    master.connect(ctx.destination);
  } catch {
    ctx = null;
  }
}

function tone(freq: number, durMs: number, whenMs = 0): void {
  if (!ctx || !master || muted) return;
  const t0 = ctx.currentTime + whenMs / 1000;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "sine";
  g.gain.setValueAtTime(0.5, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + durMs / 1000);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + durMs / 1000);
}

export function sfxDispatch(): void {
  ensureAudio();
  tone(520 + Math.random() * 30, 70);
}

export function sfxBuy(): void {
  ensureAudio();
  tone(1500, 45);
}

export function sfxBenchmark(): void {
  ensureAudio();
  tone(880, 120);
  tone(1320, 150, 110);
}

export function sfxEpoch(): void {
  ensureAudio();
  tone(220, 180);
}
