import { create } from "zustand";

type PortfolioState = {
  shares: Record<string, number>;
  buy: (id: string, qty: number, cap: number) => boolean;
};

export const usePortfolio = create<PortfolioState>((set, get) => ({
  shares: {},
  buy: (id, qty, cap) => {
    const current = get().shares[id] ?? 0;
    if (qty < 1 || current + qty > cap) return false;
    set({ shares: { ...get().shares, [id]: current + qty } });
    return true;
  },
}));
