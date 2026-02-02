import { create } from "zustand";

export type DashboardBlock =
  | { type: "kpi"; props: { metric: string } }
  | { type: "chart"; props: { chartType: "line" | "bar" | "pie"; metric: string; range: string } }
  | { type: "table"; props: { dataset: "orders" | "customers"; limit?: number } }
  | { type: "alerts"; props: { severity: "low" | "medium" | "high" } }
  | { type: "email"; props: { to?: string; subject?: string; body?: string } }
  | { type: "export"; props: { format: "pdf" | "csv" } };

type DashboardState = {
  blocks: DashboardBlock[];
  setBlocks: (blocks: DashboardBlock[]) => void;
  clear: () => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  blocks: [],
  setBlocks: (blocks) => set({ blocks }),
  clear: () => set({ blocks: [] }),
}));
