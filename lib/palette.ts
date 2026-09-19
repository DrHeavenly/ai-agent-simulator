/** Agent-ops console palette: phosphor green Lab, amber Mesh. Device colors
 *  from the fiction — artwork only, nothing structural. Unknown ids fall
 *  back to signal green. */

export const DEFAULT_ACCENT = "#4ade80";
export const LAB_ACCENT = "#4ade80";
export const MESH_ACCENT = "#f59e0b";
export const SIM_ACCENT = LAB_ACCENT;
export const CHAIN_ACCENT = MESH_ACCENT;

export type World = "lab" | "mesh" | "both" | "sim" | "chain";

export function worldAccent(world: World): string {
  if (world === "lab" || world === "sim") return LAB_ACCENT;
  if (world === "mesh" || world === "chain") return MESH_ACCENT;
  return DEFAULT_ACCENT;
}

const FLEET: Record<string, string> = {
  runner: "#4ade80",
  copywriter: "#34d399",
  coder: "#22d3ee",
  researcher: "#a3e635",
  manager: "#facc15",
  swarm: "#fb923c",
};

const FRONTIER: Record<string, string> = {
  vulcan: "#fbbf24",
  mercury: "#f59e0b",
  apollo: "#22d3ee",
  hermes: "#4ade80",
  blackhole: "#f87171",
};

const RELICS: Record<string, string> = {
  genesisweights: "#fbbf24",
  genesisShard: "#fbbf24",
  deadapikey: "#22d3ee",
  deadWalletKey: "#22d3ee",
  badge51: "#fb923c",
  coldseed: "#4ade80",
  coldSeed: "#4ade80",
  consensusrelic: "#a3e635",
  consensusRelic: "#a3e635",
  mergeconflict: "#f59e0b",
  forkBit: "#f59e0b",
  whaleldger: "#facc15",
  whaleLedger: "#facc15",
  devnullcoin: "#7d938a",
  nullCoin: "#7d938a",
};

export function deviceAccent(kind: "fleet" | "frontier" | "relic", id: string): string {
  const table = kind === "fleet" ? FLEET : kind === "frontier" ? FRONTIER : RELICS;
  return table[id] ?? DEFAULT_ACCENT;
}
