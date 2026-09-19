/**
 * Accent colours for the Lab, the Mesh, the fleet, the Frontier five, and the
 * eight relics — pulled from the fiction, not a colour wheel.
 *
 * These values reach the artwork and stop there: `AgentDevice`,
 * `FrontierDevice`, `RelicDevice`, and the world sigils. Nothing structural
 * reads them. The site's own surface is achromatic (see the palette note in
 * `app/globals.css`), which is what lets two world colours plus nineteen
 * device colours exist without the chrome changing hue — the colour is on the
 * object you look at, not on the page you read.
 *
 * Every value is graded for the slate ground: lifted in lightness, chroma
 * held close on purpose — devices are *distinguishable*, not a rainbow.
 *
 * Unknown ids fall back to amethyst, so nothing has to be registered here
 * before it can be shown.
 */

export const DEFAULT_ACCENT = "#b6a6d8";
export const LAB_ACCENT = "#8cb3d3";
export const MESH_ACCENT = "#85bfb2";
// Legacy aliases — old imports keep working during the port.
export const SIM_ACCENT = LAB_ACCENT;
export const CHAIN_ACCENT = MESH_ACCENT;

export type World = "lab" | "mesh" | "both" | "sim" | "chain";

export function worldAccent(world: World): string {
  if (world === "lab" || world === "sim") return LAB_ACCENT;
  if (world === "mesh" || world === "chain") return MESH_ACCENT;
  return DEFAULT_ACCENT;
}

const FLEET: Record<string, string> = {
  runner: "#8cb3d3",
  copywriter: "#9ccfcc",
  coder: "#a79ad4",
  researcher: "#dcc084",
  manager: "#cc7c86",
  swarm: "#d4837c",
};

const FRONTIER: Record<string, string> = {
  vulcan: "#e0b13f",
  mercury: "#dcae6e",
  apollo: "#74b5c5",
  hermes: "#bcc6a8",
  blackhole: "#d98a83",
};

const RELICS: Record<string, string> = {
  genesisweights: "#e0b13f",
  genesisShard: "#e0b13f",
  deadapikey: "#9dbdd2",
  deadWalletKey: "#9dbdd2",
  badge51: "#d5a5a5",
  coldseed: "#99c8bd",
  coldSeed: "#99c8bd",
  consensusrelic: "#c9b8d1",
  consensusRelic: "#c9b8d1",
  mergeconflict: "#d1b396",
  forkBit: "#d1b396",
  whaleldger: "#e5b976",
  whaleLedger: "#e5b976",
  devnullcoin: "#a6bad0",
  nullCoin: "#a6bad0",
};

export function deviceAccent(kind: "fleet" | "frontier" | "relic", id: string): string {
  const table = kind === "fleet" ? FLEET : kind === "frontier" ? FRONTIER : RELICS;
  return table[id] ?? DEFAULT_ACCENT;
}
