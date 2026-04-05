"use client";

import { useWorkspaceStore } from "@/store/workspace-store";
import type { CurrencyCode } from "@/lib/utils";

const currencies: { code: CurrencyCode; flag: string; label: string }[] = [
  { code: "USD", flag: "🇺🇸", label: "USD" },
  { code: "IDR", flag: "🇮🇩", label: "IDR" },
  { code: "EUR", flag: "🇪🇺", label: "EUR" },
];

export default function Header() {
  const { currency, setCurrency, getItemCount, setCheckoutOpen } =
    useWorkspaceStore();
  const itemCount = getItemCount();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-black">
              monis
            </h1>
            <span className="text-xs font-medium text-gray-400 mt-1">
              workspace builder
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Currency Switcher */}
            <div className="flex items-center bg-gray-50 rounded-full p-1 gap-0.5">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCurrency(c.code)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    currency === c.code
                      ? "bg-white text-black shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setCheckoutOpen(true)}
              className="btn-primary relative"
              id="header-cart-btn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="hidden sm:inline">My Setup</span>
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
