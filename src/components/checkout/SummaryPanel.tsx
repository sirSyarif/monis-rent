"use client";

import { useWorkspaceStore } from "@/store/workspace-store";

import { formatPrice } from "@/lib/utils";

const DURATION_OPTIONS = [
  { months: 1 as const, label: "1 mo" },
  { months: 3 as const, label: "3 mo" },
  { months: 6 as const, label: "6 mo" },
  { months: 12 as const, label: "12 mo" },
];

export default function SummaryPanel() {
  const {
    canvasItems,
    rentalDuration,
    currency,
    setRentalDuration,
    removeFromCanvas,
    incrementQuantity,
    decrementQuantity,
    getMonthlyTotal,
    getDiscountedTotal,
    setCheckoutOpen,
    getItemCount,
  } = useWorkspaceStore();

  const monthlyTotal = getMonthlyTotal();
  const discountedTotal = getDiscountedTotal();
  const itemCount = getItemCount();
  const hasDiscount = rentalDuration > 1;

  return (
    <aside
      className="w-full lg:w-[360px] lg:sticky lg:top-[116px] lg:self-start flex flex-col gap-4"
      id="summary-panel"
    >
      {/* Duration Selector */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Rental Duration
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {DURATION_OPTIONS.map((opt) => (
            <button
              key={opt.months}
              onClick={() => setRentalDuration(opt.months)}
              className={`py-2 rounded-full text-xs font-medium transition-all ${
                rentalDuration === opt.months
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              id={`duration-${opt.months}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {hasDiscount && (
          <p className="text-xs text-accent-green font-medium mt-2 text-center">
            Save {rentalDuration === 3 ? "10" : rentalDuration === 6 ? "20" : "30"}% with {rentalDuration}-month plan
          </p>
        )}
      </div>

      {/* Cart Items */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex-1">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Your Setup ({itemCount} {itemCount === 1 ? "item" : "items"})
        </h3>

        {canvasItems.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-3xl mb-2">🏗️</div>
            <p className="text-sm text-gray-400">
              Add products to start building
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {canvasItems.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors animate-fade-in"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatPrice(item.product.monthlyPrice, currency)}/mo
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => decrementQuantity(item.product.id)}
                    className="quantity-btn"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => incrementQuantity(item.product.id)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCanvas(item.product.id)}
                  className="btn-icon w-7 h-7 text-gray-400 hover:text-accent-red"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total */}
      {canvasItems.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 animate-fade-in">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-sm text-gray-500">Monthly Total</span>
            <span
              className={`text-sm ${hasDiscount ? "line-through text-gray-400" : "font-bold text-gray-900"}`}
            >
              {formatPrice(monthlyTotal, currency)}
            </span>
          </div>
          {hasDiscount && (
            <div className="flex justify-between items-baseline mb-3">
              <span className="text-sm text-accent-green font-medium">
                {rentalDuration}-month price
              </span>
              <span className="text-xl font-bold text-gray-900">
                {formatPrice(discountedTotal, currency)}
                <span className="text-xs text-gray-400 font-normal">/mo</span>
              </span>
            </div>
          )}
          {!hasDiscount && <div className="mb-2" />}

          <button
            onClick={() => setCheckoutOpen(true)}
            className="btn-primary w-full py-3 text-base"
            id="checkout-btn"
          >
            Rent Your Setup
          </button>
        </div>
      )}
    </aside>
  );
}
