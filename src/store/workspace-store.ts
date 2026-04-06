import { create } from "zustand";
import {
  type Product,
  type CategorySlug,
  ALL_PRODUCTS,
  CATEGORY_SLUGS,
} from "@/data/products";
import { type CurrencyCode, getRentalMultiplier } from "@/lib/utils";

export interface CanvasItem {
  product: Product;
  quantity: number;
  position?: { x: number; y: number };
  scale?: number;
}

interface WorkspaceState {
  activeCategory: CategorySlug;
  canvasItems: CanvasItem[];
  currency: CurrencyCode;
  rentalDuration: 1 | 3 | 6 | 12;
  checkoutOpen: boolean;
  lastAction: string | null;
  activePresetId: string | null;

  addToCanvas: (product: Product, position?: { x: number; y: number }) => void;
  removeFromCanvas: (productId: number) => void;
  incrementQuantity: (productId: number) => void;
  decrementQuantity: (productId: number) => void;
  clearCanvas: () => void;
  setItemPosition: (productId: number, position: { x: number; y: number }) => void;
  setItemScale: (productId: number, scale: number) => void;
  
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
  clearLastAction: () => void;
}

export interface PresetConfig {
  id: string;
  name: string;
  description: string;
  productIds: number[];
}

export const PRESETS: PresetConfig[] = [
  {
    id: "essential",
    name: "Essential setup",
    description: "Essential workspace for focused minds",
    productIds: [104, 6, 28, 151],
  },
  {
    id: "multitasking",
    name: "Multitasking setup",
    description: "Dual monitor powerhouse for coders",
    productIds: [5, 126, 6, 28, 8, 35, 16, 151],
  },
  {
    id: "individual",
    name: "Individual setup",
    description: "Balanced setup for growing teams",
    productIds: [63, 6, 7, 8, 9, 16],
  },
];

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  canvasItems: [],
  rentalDuration: 1,
  activeCategory: CATEGORY_SLUGS[0],
  currency: "IDR",
  checkoutOpen: false,
  lastAction: null,
  activePresetId: null,

  addToCanvas: (product, position) => {
    const isDesk = product.slug.includes("desk") || product.tags?.some(t => t.name.toLowerCase() === "desk") || (product.primaryCategory === "furniture" && product.name.toLowerCase().includes("desk"));
    const isChair = product.slug.includes("chair") || product.tags?.some(t => t.name.toLowerCase() === "chair") || (product.primaryCategory === "furniture" && product.name.toLowerCase().includes("chair"));
    
    set((state) => {
      let nextItems = [...state.canvasItems];

      if (isDesk) {
         nextItems = nextItems.filter(item => !(item.product.slug.includes("desk") || item.product.tags?.some(t => t.name.toLowerCase() === "desk") || (item.product.primaryCategory === "furniture" && item.product.name.toLowerCase().includes("desk"))));
      } else if (isChair) {
         nextItems = nextItems.filter(item => !(item.product.slug.includes("chair") || item.product.tags?.some(t => t.name.toLowerCase() === "chair") || (item.product.primaryCategory === "furniture" && item.product.name.toLowerCase().includes("chair"))));
      }

      const existing = nextItems.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          canvasItems: nextItems.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1, position: position || item.position }
              : item
          ),
          lastAction: `Added another ${product.name}`,
        };
      }
      return { 
        canvasItems: [...nextItems, { product, quantity: 1, position: position || { x: 0, y: 0 } }],
        lastAction: `Added ${product.name} to setup`,
        activePresetId: null,
      };
    });
  },

  removeFromCanvas: (productId) =>
    set((state) => ({
      canvasItems: state.canvasItems.filter((item) => item.product.id !== productId),
      lastAction: "Item removed from setup",
      activePresetId: null,
    })),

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
          canvasItems: state.canvasItems.filter((i) => i.product.id !== productId),
          lastAction: `Removed ${item.product.name}`,
        };
      }
      return {
        canvasItems: state.canvasItems.map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        ),
      };
    }),

  setItemPosition: (productId, position) =>
    set((state) => ({
      canvasItems: state.canvasItems.map((item) =>
        item.product.id === productId ? { ...item, position } : item
      ),
    })),

  setItemScale: (productId, scale) =>
    set((state) => ({
      canvasItems: state.canvasItems.map((item) =>
        item.product.id === productId ? { ...item, scale } : item
      ),
    })),

  clearCanvas: () => set({ canvasItems: [], activePresetId: null }),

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
    const newCanvasItems: CanvasItem[] = [];
    
    preset.productIds.forEach((pid) => {
      const productItem = ALL_PRODUCTS.find((p) => p.id === pid);
      if (productItem) {
        newCanvasItems.push({ product: productItem, quantity: 1, position: { x: 0, y: 0 } });
      }
    });

    if (newCanvasItems.length > 0) {
      set({
        canvasItems: newCanvasItems,
        lastAction: `Applied "${preset.name}" preset`,
        activePresetId: preset.id,
      });
    }
  },

  clearLastAction: () => set({ lastAction: null }),
}));
