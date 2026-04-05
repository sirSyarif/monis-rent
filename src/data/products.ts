export type ProductCategory = "desk" | "chair" | "accessory";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  description: string;
  features: string[];
}

export type DeskId = "minimal_desk" | "standing_desk";
export type ChairId = "ergonomic_chair" | "basic_chair";
export type AccessoryId = "monitor" | "lamp" | "plant" | "keyboard";

export const DESKS: Product[] = [
  {
    id: "minimal_desk",
    name: "Minimal Desk",
    category: "desk",
    price: 15,
    image: "/images/minimal-desk.png",
    description: "Clean, simple workspace for focused work",
    features: ["120cm × 60cm surface", "Cable management", "Bamboo finish"],
  },
  {
    id: "standing_desk",
    name: "Standing Desk",
    category: "desk",
    price: 25,
    image: "/images/standing-desk.png",
    description: "Height-adjustable for sit-stand flexibility",
    features: [
      "Electric height adjust",
      "Memory presets",
      "140cm × 70cm surface",
    ],
  },
];

export const CHAIRS: Product[] = [
  {
    id: "ergonomic_chair",
    name: "Ergonomic Chair",
    category: "chair",
    price: 20,
    image: "/images/ergonomic-chair.png",
    description: "Full lumbar support for all-day comfort",
    features: [
      "Adjustable armrests",
      "Mesh back",
      "Headrest included",
    ],
  },
  {
    id: "basic_chair",
    name: "Basic Chair",
    category: "chair",
    price: 10,
    image: "/images/basic-chair.png",
    description: "Comfortable essentials at a great price",
    features: ["Padded seat", "Swivel base", "Height adjustable"],
  },
];

export const ACCESSORIES: Product[] = [
  {
    id: "monitor",
    name: "24\" Monitor",
    category: "accessory",
    price: 12,
    image: "/images/monitor.png",
    description: "Full HD display for productivity",
    features: ["1080p IPS panel", "HDMI + USB-C", "Adjustable stand"],
  },
  {
    id: "lamp",
    name: "Desk Lamp",
    category: "accessory",
    price: 5,
    image: "/images/lamp.png",
    description: "Warm LED light with adjustable brightness",
    features: ["Touch dimmer", "USB charging port", "Flexible neck"],
  },
  {
    id: "plant",
    name: "Desk Plant",
    category: "accessory",
    price: 3,
    image: "/images/plant.png",
    description: "Add life to your workspace",
    features: ["Low maintenance", "Air purifying", "Ceramic pot included"],
  },
  {
    id: "keyboard",
    name: "Mechanical Keyboard",
    category: "accessory",
    price: 4,
    image: "/images/keyboard.png",
    description: "Tactile typing experience",
    features: ["Brown switches", "Wireless + USB", "Compact layout"],
  },
];

export const ALL_PRODUCTS: Product[] = [...DESKS, ...CHAIRS, ...ACCESSORIES];

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export interface PresetConfig {
  id: string;
  name: string;
  description: string;
  emoji: string;
  desk: DeskId;
  chair: ChairId;
  accessories: {
    monitors: number;
    lamp: boolean;
    plant: boolean;
    keyboard: boolean;
  };
}

export const PRESETS: PresetConfig[] = [
  {
    id: "minimal",
    name: "Minimal Setup",
    description: "Essential workspace for focused minds",
    emoji: "🧘",
    desk: "minimal_desk",
    chair: "basic_chair",
    accessories: {
      monitors: 0,
      lamp: true,
      plant: true,
      keyboard: false,
    },
  },
  {
    id: "developer_pro",
    name: "Developer Pro",
    description: "Dual monitor powerhouse for coders",
    emoji: "💻",
    desk: "standing_desk",
    chair: "ergonomic_chair",
    accessories: {
      monitors: 2,
      lamp: true,
      plant: true,
      keyboard: true,
    },
  },
  {
    id: "startup_desk",
    name: "Startup Desk",
    description: "Balanced setup for growing teams",
    emoji: "🚀",
    desk: "standing_desk",
    chair: "ergonomic_chair",
    accessories: {
      monitors: 1,
      lamp: true,
      plant: false,
      keyboard: true,
    },
  },
];
