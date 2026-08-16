/**
 * Developer-only Heat Check response fixture.
 * These records are intentionally not restaurant entities and must never be
 * merged into sourced place records, maps, saved items, or personal activity.
 */
export type SandboxHeatSignal = {
  id: "sandbox-fire" | "sandbox-ice";
  state: "fire" | "ice";
  title: string;
  explanation: string;
};

export const developerHeatCheckSandboxResponse: ReadonlyArray<SandboxHeatSignal> = [
  {
    id: "sandbox-fire",
    state: "fire",
    title: "Synthetic Fire filter result",
    explanation: "Developer-only visual state. It is not a restaurant, review, rating, or reputation claim.",
  },
  {
    id: "sandbox-ice",
    state: "ice",
    title: "Synthetic Ice filter result",
    explanation: "Developer-only visual state. It is not a restaurant, review, rating, or reputation claim.",
  },
];
