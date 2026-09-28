"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartLine } from "./types";

interface CartState {
  lines: CartLine[];
  open: boolean;
  setOpen: (open: boolean) => void;
  addLine: (line: CartLine) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      setOpen: (open) => set({ open }),
      addLine: (incoming) => set((state) => {
        const existing = state.lines.find((line) => line.lineId === incoming.lineId);
        return {
          open: true,
          lines: existing
            ? state.lines.map((line) => line.lineId === incoming.lineId ? { ...line, quantity: line.quantity + incoming.quantity } : line)
            : [...state.lines, incoming],
        };
      }),
      updateQuantity: (lineId, quantity) => set((state) => ({ lines: quantity < 1 ? state.lines.filter((line) => line.lineId !== lineId) : state.lines.map((line) => line.lineId === lineId ? { ...line, quantity } : line) })),
      removeLine: (lineId) => set((state) => ({ lines: state.lines.filter((line) => line.lineId !== lineId) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "jersey-kits-cart", partialize: (state) => ({ lines: state.lines }) },
  ),
);

export const cartLineTotal = (line: CartLine) => (line.price + (line.personalization?.price ?? 0) + (line.badge?.price ?? 0)) * line.quantity;
