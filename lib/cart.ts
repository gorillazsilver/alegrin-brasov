"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { findItem, unitPrice } from "@/lib/menu";
import { lei } from "@/lib/utils";
import { site } from "@/lib/site";

/*
 * The cart. Kept in localStorage, so a guest who closes the tab finds the
 * order where they left it. There is no payment: checkout builds a WhatsApp
 * message that the restaurant confirms.
 */

export type CartLine = {
  /** Item id plus its choices, so "Sos Alegrin" and "Mujdei" are two lines. */
  key: string;
  itemId: string;
  qty: number;
  choices: Record<string, string>;
  grams?: number;
};

export type Pickup = { name: string; phone: string; when: string; notes: string };

type CartState = {
  lines: CartLine[];
  open: boolean;
  /** Bumped on every add, so the cart button can play its bounce. */
  pulse: number;
  pickup: Pickup;
  add: (itemId: string, choices?: Record<string, string>, grams?: number, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  setPickup: (patch: Partial<Pickup>) => void;
};

const lineKey = (itemId: string, choices: Record<string, string>, grams?: number) =>
  [itemId, ...Object.entries(choices).sort().map(([group, choice]) => `${group}:${choice}`), grams ? `g:${grams}` : ""]
    .filter(Boolean)
    .join("|");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      pulse: 0,
      pickup: { name: "", phone: "", when: "Cât mai repede", notes: "" },
      add: (itemId, choices = {}, grams, qty = 1) =>
        set((state) => {
          const key = lineKey(itemId, choices, grams);
          const existing = state.lines.find((line) => line.key === key);
          const lines = existing
            ? state.lines.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
            : [...state.lines, { key, itemId, qty, choices, grams }];
          return { lines, pulse: state.pulse + 1 };
        }),
      setQty: (key, qty) =>
        set((state) => ({
          lines: qty <= 0 ? state.lines.filter((line) => line.key !== key) : state.lines.map((line) => (line.key === key ? { ...line, qty } : line)),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
      setPickup: (patch) => set((state) => ({ pickup: { ...state.pickup, ...patch } })),
    }),
    {
      name: "alegrin-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines, pickup: state.pickup }),
      /* Hydrated after mount (see CartHydrator) so server and first client render match. */
      skipHydration: true,
    },
  ),
);

/** Human label for a line's choices: "Picante · Mujdei" or "~1,2 kg". */
export function lineDetail(line: CartLine) {
  const item = findItem(line.itemId);
  if (!item) return "";
  const parts =
    item.options?.map((group) => group.choices.find((choice) => choice.id === line.choices[group.id])?.label).filter(Boolean) ?? [];
  if (line.grams) parts.push(`~${(line.grams / 1000).toLocaleString("ro-RO")} kg`);
  return parts.join(" · ");
}

export function lineTotal(line: CartLine) {
  const item = findItem(line.itemId);
  return item ? unitPrice(item, line.grams) * line.qty : 0;
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

/** The WhatsApp message the guest sends. Plain text, one line per item. */
export function orderMessage(lines: CartLine[], pickup: Pickup) {
  const rows = lines.map((line) => {
    const item = findItem(line.itemId);
    const detail = lineDetail(line);
    return `• ${line.qty} × ${item?.name ?? line.itemId}${detail ? ` (${detail})` : ""} — ${lei(lineTotal(line))}`;
  });
  const weighed = lines.some((line) => line.grams);
  const preorder = lines.some((line) => findItem(line.itemId)?.preorder);
  return [
    `Salut, ${site.name}! Aș vrea să comand pentru ridicare:`,
    "",
    ...rows,
    "",
    `Total estimat: ${lei(cartTotal(lines))}${weighed ? " (puiul se cântărește)" : ""}`,
    preorder ? "Conține produse cu precomandă." : "",
    "",
    `Nume: ${pickup.name}`,
    `Telefon: ${pickup.phone}`,
    `Ridicare: ${pickup.when}`,
    pickup.notes ? `Mențiuni: ${pickup.notes}` : "",
  ]
    .filter((row, index, all) => row !== "" || all[index - 1] !== "")
    .join("\n")
    .trim();
}
