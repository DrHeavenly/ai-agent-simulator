/* The v2 sim: pure TypeScript, no React. Components render; they never
   compute. Every balance number arrives via config.generated. */

export * from "./decimal";
export * from "./types";
export * from "./state";
export * from "./format";
export * from "./multipliers";
export * from "./mesh";
export * from "./resets";
export * from "./frontier";
export * from "./tick";
export * from "./roadmap";
export * from "./benchmarks";
export * from "./save";
export * from "./audio";
export {
  revenuePerSecond,
  inferencePerSecond,
  dispatchPower,
  agentCost,
  agentCostN,
  agentMaxAffordable,
  buyAgent,
  buyLabUpgrade,
  dispatch,
  earnRevenue,
  earnInference,
  hostWalletIsInference,
  hostGateMet,
} from "./economy";
