import { create } from "zustand";
import {
  type DeskId,
  type ChairId,
  type PresetConfig,
  DESKS,
  CHAIRS,
  ACCESSORIES,
  getProductById,
} from "@/data/products";
import { type CurrencyCode, getRentalMultiplier } from "@/lib/utils";

export type CategoryTab = "desk" | "chair" | "accessories";

interface AccessoriesState {
  monitors: number;
  lamp: boolean;
  plant: boolean;
  keyboard: boolean;
}

interface WorkspaceState {
  desk: DeskId | null;
  chair: ChairId | null;
  accessories: AccessoriesState;
  rentalDuration: 1 | 3 | 6 | 12;
  activeCategory: CategoryTab;
  currency: CurrencyCode;
  checkoutOpen: boolean;
  lastAction: string | null;

  setDesk: (desk: DeskId | null) => void;
  setChair: (chair: ChairId | null) => void;
  toggleAccessory: (key: keyof Omit<AccessoriesState, "monitors">) => void;
  addMonitor: () => void;
  removeMonitor: () => void;
  setRentalDuration: (months: 1 | 3 | 6 | 12) => void;
  setActiveCategory: (category: CategoryTab) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setCheckoutOpen: (open: boolean) => void;
  applyPreset: (preset: PresetConfig) => void;
  resetWorkspace: () => void;
  getMonthlyTotal: () => number;
  getDiscountedTotal: () => number;
  getSelectedItems: () => { name: string; price: number; quantity: number }[];
  getItemCount: () => number;
}

const initialAccessories: AccessoriesState = {
  monitors: 0,
  lamp: false,
  plant: false,
  keyboard: false,
};

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  desk: null,
  chair: null,
  accessories: { ...initialAccessories },
  rentalDuration: 1,
  activeCategory: "desk",
  currency: "USD",
  checkoutOpen: false,
  lastAction: null,

  setDesk: (desk) => set({ desk, lastAction: desk ? `Selected ${desk}` : "Removed desk" }),

  setChair: (chair) =>
    set({ chair, lastAction: chair ? `Selected ${chair}` : "Removed chair" }),

  toggleAccessory: (key) =>
    set((state) => ({
      accessories: {
        ...state.accessories,
        [key]: !state.accessories[key],
      },
      lastAction: state.accessories[key] ? `Removed ${key}` : `Added ${key}`,
    })),

  addMonitor: () =>
    set((state) => {
      if (state.accessories.monitors >= 3) return state;
      return {
        accessories: {
          ...state.accessories,
          monitors: state.accessories.monitors + 1,
        },
        lastAction: `Added monitor (${state.accessories.monitors + 1})`,
      };
    }),

  removeMonitor: () =>
    set((state) => {
      if (state.accessories.monitors <= 0) return state;
      return {
        accessories: {
          ...state.accessories,
          monitors: state.accessories.monitors - 1,
        },
        lastAction: `Removed monitor (${state.accessories.monitors - 1})`,
      };
    }),

  setRentalDuration: (months) => set({ rentalDuration: months }),

  setActiveCategory: (category) => set({ activeCategory: category }),

  setCurrency: (currency) => set({ currency }),

  setCheckoutOpen: (open) => set({ checkoutOpen: open }),

  applyPreset: (preset) =>
    set({
      desk: preset.desk,
      chair: preset.chair,
      accessories: { ...preset.accessories },
      lastAction: `Applied "${preset.name}" preset`,
    }),

  resetWorkspace: () =>
    set({
      desk: null,
      chair: null,
      accessories: { ...initialAccessories },
      lastAction: "Reset workspace",
    }),

  getMonthlyTotal: () => {
    const state = get();
    let total = 0;

    if (state.desk) {
      const deskProduct = getProductById(state.desk);
      if (deskProduct) total += deskProduct.price;
    }

    if (state.chair) {
      const chairProduct = getProductById(state.chair);
      if (chairProduct) total += chairProduct.price;
    }

    const monitorProduct = getProductById("monitor");
    if (monitorProduct) total += monitorProduct.price * state.accessories.monitors;

    const toggleAccessories: (keyof Omit<AccessoriesState, "monitors">)[] = [
      "lamp",
      "plant",
      "keyboard",
    ];
    for (const key of toggleAccessories) {
      if (state.accessories[key]) {
        const product = getProductById(key);
        if (product) total += product.price;
      }
    }

    return total;
  },

  getDiscountedTotal: () => {
    const state = get();
    const monthly = state.getMonthlyTotal();
    return monthly * getRentalMultiplier(state.rentalDuration);
  },

  getSelectedItems: () => {
    const state = get();
    const items: { name: string; price: number; quantity: number }[] = [];

    if (state.desk) {
      const p = getProductById(state.desk);
      if (p) items.push({ name: p.name, price: p.price, quantity: 1 });
    }

    if (state.chair) {
      const p = getProductById(state.chair);
      if (p) items.push({ name: p.name, price: p.price, quantity: 1 });
    }

    if (state.accessories.monitors > 0) {
      const p = getProductById("monitor");
      if (p)
        items.push({
          name: p.name,
          price: p.price,
          quantity: state.accessories.monitors,
        });
    }

    const toggleKeys: (keyof Omit<AccessoriesState, "monitors">)[] = [
      "lamp",
      "plant",
      "keyboard",
    ];
    for (const key of toggleKeys) {
      if (state.accessories[key]) {
        const p = getProductById(key);
        if (p) items.push({ name: p.name, price: p.price, quantity: 1 });
      }
    }

    return items;
  },

  getItemCount: () => {
    const state = get();
    let count = 0;
    if (state.desk) count++;
    if (state.chair) count++;
    count += state.accessories.monitors;
    if (state.accessories.lamp) count++;
    if (state.accessories.plant) count++;
    if (state.accessories.keyboard) count++;
    return count;
  },
}));
