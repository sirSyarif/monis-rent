import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}

export type CurrencyCode = "USD" | "IDR" | "EUR";

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  rate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    label: "USD ($)",
    locale: "en-US",
    rate: 1,
  },
  IDR: {
    code: "IDR",
    symbol: "Rp",
    label: "IDR (Rp)",
    locale: "id-ID",
    rate: 15800,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    label: "EUR (€)",
    locale: "de-DE",
    rate: 0.92,
  },
};

export function formatPrice(
  amountUSD: number,
  currency: CurrencyCode = "USD"
): string {
  const config = CURRENCIES[currency];
  const converted = amountUSD * config.rate;

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.code,
    minimumFractionDigits: currency === "IDR" ? 0 : 2,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(converted);
}

export function getRentalMultiplier(months: number): number {
  switch (months) {
    case 1:
      return 1;
    case 3:
      return 0.9;
    case 6:
      return 0.8;
    case 12:
      return 0.7;
    default:
      return 1;
  }
}

export function getDiscountLabel(months: number): string | null {
  switch (months) {
    case 3:
      return "10% off";
    case 6:
      return "20% off";
    case 12:
      return "30% off";
    default:
      return null;
  }
}
