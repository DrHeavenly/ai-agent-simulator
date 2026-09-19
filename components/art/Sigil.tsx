import type { CSSProperties } from "react";
import { worldAccent, type World } from "@/lib/palette";

/**
 * The Lab / Mesh sigils. Rezero's crest taught the shape: one device that
 * carries the page, in the world's colour, while the chrome stays
 * achromatic. Ours is a bench lamp over a ledger — the Lab's promise that
 * the numbers add up. The Mesh turns it 180 degrees: the same lamp, the
 * distributed grid.
 */

function BenchMark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx={50} cy={50} r={46} strokeWidth={0.9} opacity={0.35} />
      <line x1={28} y1={66} x2={72} y2={66} strokeWidth={1.4} opacity={0.9} />
      <line x1={50} y1={66} x2={50} y2={34} strokeWidth={1.4} opacity={0.9} />
      <path d="M50 24 L62 38 L38 38 Z" strokeWidth={1.4} opacity={0.9} />
      <circle cx={50} cy={50} r={3} fill="currentColor" stroke="none" opacity={0.9} />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const rad = ((a - 90) * Math.PI) / 180;
        return <circle key={a} cx={50 + 30 * Math.cos(rad)} cy={50 + 30 * Math.sin(rad)} r={1.5} fill="currentColor" stroke="none" opacity={0.55} />;
      })}
    </svg>
  );
}

export function WorldSigil({ world, size = 44, className = "", style }: { world: World; size?: number; className?: string; style?: CSSProperties }) {
  const rotate = world === "mesh" || world === "chain" ? 180 : world === "both" ? 90 : 0;
  return (
    <span className={className} style={{ color: worldAccent(world), display: "inline-block", transform: `rotate(${rotate}deg)`, ...style }}>
      <BenchMark size={size} />
    </span>
  );
}
