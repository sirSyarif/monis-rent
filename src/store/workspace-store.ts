import { create } from "zustand";
import {
  type Product,
  type CategorySlug,
  ALL_PRODUCTS,
  CATEGORY_SLUGS,
} from "@/data/products";
import { type CurrencyCode, getRentalMultiplier } from "@/lib/utils";

interface CanvasItem {
  product: Product;
  quantity: number;
}

interface WorkspaceState {
  canvasItems: CanvasItem[];
  rentalDuration: 1 | 3 | 6 | 12;
  activeCategory: CategorySlug;
  currency: CurrencyCode;
  checkoutOpen: boolean;
  lastAction: string | null;

  addToCanvas: (product: Product) => void;
  removeFromCanvas: (productId: number) => void;
  incrementQuantity: (productId: number) => void;
  decrementQuantity: (productId: number) => void;
  isInCanvas: (productId: number) => boolean;
  getCanvasQuantity: (productId: number) => number;
  setRentalDuration: (months: 1 | 3 | 6 | 12) => void;
  setActiveCategory: (category: CategorySlug) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setCheckoutOpen: (open: boolean) => void;
  resetWorkspace: () => void;
  getMonthlyTotal: () => number;
  getDiscountedTotal: () => number;
  getItemCount: () => number;
  applyPreset: (preset: PresetConfig) => void;
}

export interface PresetConfig {
  id: string;
  name: string;
  description: string;
  emoji: string;
  productIds: number[];
}

export const PRESETS: PresetConfig[] = [
  {
    id: "minimal",
    name: "Minimal Setup",
    description: "Essential workspace for focused minds",
    emoji: "🧘",
    productIds: [104, 6, 28, 151],
  },
  {
    id: "developer_pro",
    name: "Developer Pro",
    description: "Dual monitor powerhouse for coders",
    emoji: "💻",
    productIds: [5, 126, 6, 28, 8, 35, 16, 151],
  },
  {
    id: "startup_desk",
    name: "Startup Desk",
    description: "Balanced setup for growing teams",
    emoji: "🚀",
    productIds: [63, 6, 7, 8, 9, 16],
  },
];

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  canvasItems: [],
  rentalDuration: 1,
  activeCategory: CATEGORY_SLUGS[0],
  currency: "USD",
  checkoutOpen: false,
  lastAction: null,

  addToCanvas: (product) =>
    set((state) => {
      const existing = state.canvasItems.find(
        (item) => item.product.id === product.id
      );
      if (existing) {
        return {
          canvasItems: state.canvasItems.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          lastAction: `Added another ${product.name}`,
        };
      }
      return {
        canvasItems: [...state.canvasItems, { product, quantity: 1 }],
        lastAction: `Added ${product.name}`,
      };
    }),

  removeFromCanvas: (productId) =>
    set((state) => {
      const item = state.canvasItems.find((i) => i.product.id === productId);
      return {
        canvasItems: state.canvasItems.filter(
          (item) => item.product.id !== productId
        ),
        lastAction: item ? `Removed ${item.product.name}` : null,
      };
    }),

  incrementQuantity: (productId) =>
    set((state) => ({
      canvasItems: state.canvasItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
          : item
      ),
    })),

  decrementQuantity: (productId) =>
    set((state) => {
      const item = state.canvasItems.find((i) => i.product.id === productId);
      if (item && item.quantity <= 1) {
        return {
          canvasItems: state.canvasItems.filter(
            (i) => i.product.id !== productId
          ),
          lastAction: `Removed ${item.product.name}`,
        };
      }
      return {
        canvasItems: state.canvasItems.map((i) =>
          i.product.id === productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };
    }),

  isInCanvas: (productId) => {
    return get().canvasItems.some((item) => item.product.id === productId);
  },

  getCanvasQuantity: (productId) => {
    const item = get().canvasItems.find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  },

  setRentalDuration: (months) => set({ rentalDuration: months }),

  setActiveCategory: (category) => set({ activeCategory: category }),

  setCurrency: (currency) => set({ currency }),

  setCheckoutOpen: (open) => set({ checkoutOpen: open }),

  resetWorkspace: () =>
    set({
      canvasItems: [],
      lastAction: "Reset workspace",
    }),

  getMonthlyTotal: () => {
    const state = get();
    return state.canvasItems.reduce(
      (total, item) => total + item.product.monthlyPrice * item.quantity,
      0
    );
  },

  getDiscountedTotal: () => {
    const state = get();
    const monthly = state.getMonthlyTotal();
    return monthly * getRentalMultiplier(state.rentalDuration);
  },

  getItemCount: () => {
    return get().canvasItems.reduce((count, item) => count + item.quantity, 0);
  },

  applyPreset: (preset) => {
    const items: CanvasItem[] = [];
    for (const id of preset.productIds) {
      const product = ALL_PRODUCTS.find((p) => p.id === id);
      if (product) {
        items.push({ product, quantity: 1 });
      }
    }
    set({
      canvasItems: items,
      lastAction: `Applied "${preset.name}" preset`,
    });
  },
}));
