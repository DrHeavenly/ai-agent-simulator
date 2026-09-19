import { deviceAccent } from "@/lib/palette";

/**
 * Authored vector devices for the fleet, the Frontier five, and the relics —
 * drawn from primitives at render time, seeded by id, ours to ship.
 *
 * Rezero's rule, re-expressed: arcs got sigils pulled from the work rather
 * than a colour wheel; agents get devices pulled from what they DO rather
 * than an emoji chart. No emoji anywhere in the game chrome.
 *
 * These are decorative. Meaning lives in the text; the device is a landmark
 * that makes a row recognisable at a glance.
 */

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

export function polygonPoints(cx: number, cy: number, r: number, n: number, rot = 0): string {
  return Array.from({ length: n }, (_, i) => polar(cx, cy, r, rot + (360 / n) * i))
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
}

interface DeviceProps {
  size?: number;
  className?: string;
  label?: string;
}

function Frame({ size = 44, className, label, color, children }: DeviceProps & { color: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className}
      role={label ? "img" : "presentation"} aria-label={label} aria-hidden={label ? undefined : true}
      fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
      <circle cx={50} cy={50} r={46} strokeWidth={0.9} opacity={0.35} />
      {children}
    </svg>
  );
}

/** The fleet: one shared ring language, gaining spokes with rank. */
export function AgentDevice({ agent, size, className, label }: DeviceProps & { agent: string }) {
  const color = deviceAccent("fleet", agent);
  const rank = ["runner", "copywriter", "coder", "researcher", "manager", "swarm"].indexOf(agent);
  const spokes = 3 + Math.max(0, rank);
  const ticks = Array.from({ length: 6 + Math.max(0, rank) * 2 }, (_, i) => {
    const a = (360 / (6 + Math.max(0, rank) * 2)) * i;
    const [x1, y1] = polar(50, 50, 39, a);
    const [x2, y2] = polar(50, 50, i % 2 === 0 ? 45 : 42.5, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={0.8} />;
  });
  return (
    <Frame size={size} className={className} label={label} color={color}>
      <g opacity={0.5}>{ticks}</g>
      <polygon points={polygonPoints(50, 50, 26, spokes, 0)} strokeWidth={1.4} opacity={0.9} />
      <circle cx={50} cy={50} r={4} fill={color} stroke="none" opacity={0.9} />
    </Frame>
  );
}

/** The Frontier five: each a distinct geometry. */
export function FrontierDevice({ model, size, className, label }: DeviceProps & { model: string }) {
  const color = deviceAccent("frontier", model);
  return (
    <Frame size={size} className={className} label={label} color={color}>
      {model === "vulcan" && (<g opacity={0.9}><circle cx={50} cy={50} r={26} strokeWidth={1.4} /><polygon points={polygonPoints(50, 50, 26, 4, 0)} strokeWidth={1} opacity={0.6} /><circle cx={50} cy={50} r={5} fill={color} stroke="none" /></g>)}
      {model === "mercury" && (<g opacity={0.9}>{[18, 30, 42].map((h) => (<line key={h} x1={30} y1={50 + h - 30} x2={70} y2={50 + h - 30} strokeWidth={h === 30 ? 2 : 1.2} />))}<line x1={50} y1={16} x2={50} y2={64} strokeWidth={1.4} /></g>)}
      {model === "apollo" && (<g opacity={0.9}><polygon points="50,20 74,50 50,80 26,50" strokeWidth={1.6} /><line x1={26} y1={50} x2={74} y2={50} strokeWidth={0.8} opacity={0.6} /><circle cx={50} cy={50} r={3.5} fill={color} stroke="none" /></g>)}
      {model === "hermes" && (<g opacity={0.9}><polyline points="34,30 52,30 42,50 60,50 40,72" strokeWidth={1.8} /><polyline points="44,26 62,26 52,46" strokeWidth={0.9} opacity={0.55} /></g>)}
      {model === "blackhole" && (<g opacity={0.9}><circle cx={50} cy={50} r={24} strokeWidth={1.5} /><circle cx={50} cy={50} r={14} strokeWidth={0.9} opacity={0.6} /><line x1={50} y1={26} x2={50} y2={38} strokeWidth={1.6} /><line x1={50} y1={62} x2={50} y2={74} strokeWidth={1.6} /></g>)}
    </Frame>
  );
}

/** The eight relics: a broken ring each (Mesh history doesn't close), own center. */
export function RelicDevice({ relic, size, className, label }: DeviceProps & { relic: string }) {
  const color = deviceAccent("relic", relic);
  return (
    <Frame size={size} className={className} label={label} color={color}>
      <path d="M50 12 A38 38 0 1 0 88 50" strokeWidth={1.2} opacity={0.8} />
      {(relic === "genesisweights" || relic === "genesisShard") && <circle cx={50} cy={50} r={10} strokeWidth={1.5} />}
      {(relic === "deadapikey" || relic === "deadWalletKey") && (<g strokeWidth={1.4}><line x1={42} y1={50} x2={58} y2={50} /><line x1={50} y1={42} x2={50} y2={58} /></g>)}
      {(relic === "badge51") && <polygon points={polygonPoints(50, 50, 12, 6, 0)} strokeWidth={1.4} />}
      {(relic === "coldseed" || relic === "coldSeed") && (<g strokeWidth={1.2}><circle cx={44} cy={46} r={5} /><circle cx={57} cy={55} r={5} /></g>)}
      {(relic === "consensusrelic" || relic === "consensusRelic") && (<g strokeWidth={1.2}><circle cx={50} cy={50} r={12} opacity={0.5} /><circle cx={50} cy={50} r={4} fill={color} stroke="none" /></g>)}
      {(relic === "mergeconflict" || relic === "forkBit") && (<g strokeWidth={1.4}><line x1={38} y1={62} x2={50} y2={38} /><line x1={62} y1={62} x2={50} y2={38} /></g>)}
      {(relic === "whaleldger" || relic === "whaleLedger") && (<g strokeWidth={1.2}><line x1={36} y1={44} x2={64} y2={44} /><line x1={36} y1={52} x2={64} y2={52} /><line x1={36} y1={60} x2={56} y2={60} /></g>)}
      {(relic === "devnullcoin" || relic === "nullCoin") && <circle cx={50} cy={50} r={11} strokeWidth={1.4} strokeDasharray="4 3" />}
    </Frame>
  );
}
