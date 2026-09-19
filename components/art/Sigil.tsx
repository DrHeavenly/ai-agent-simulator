import type { CSSProperties } from "react";
import { worldAccent, type World } from "@/lib/palette";

/**
 * The Lab / Mesh sigils: a status lamp in a sonar ring. The Lab lamp is
 * phosphor green, steady; the Mesh turns it amber and rotates the sweep.
 * Drawn from primitives, ours to ship.
 */

function LampMark({ size, sweep = 0 }: { size: number; sweep?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinecap="round"
      style={{ transform: `rotate(${sweep}deg)` }}>
      <circle cx={50} cy={50} r={46} strokeWidth={1} opacity={0.3} />
      <circle cx={50} cy={50} r={36} strokeWidth={0.75} opacity={0.45} strokeDasharray="6 4" />
      <circle cx={50} cy={50} r={26} strokeWidth={0.75} opacity={0.5} />
      <line x1={50} y1={50} x2={50} y2={16} strokeWidth={1.2} opacity={0.8} />
      <circle cx={50} cy={50} r={7} fill="currentColor" stroke="none" opacity={0.95} />
      <circle cx={50} cy={50} r={12} strokeWidth={1} opacity={0.5} />
    </svg>
  );
}

export function WorldSigil({ world, size = 44, className = "", style }: { world: World; size?: number; className?: string; style?: CSSProperties }) {
  const mesh = world === "mesh" || world === "chain";
  return (
    <span className={className} style={{ color: worldAccent(world), display: "inline-block", ...style }}>
      <LampMark size={size} sweep={mesh ? 135 : 0} />
    </span>
  );
}
