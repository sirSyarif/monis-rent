"use client";

import { useWorkspaceStore } from "@/store/workspace-store";
import { formatPrice } from "@/lib/utils";

export default function CheckoutModal() {
  const {
    checkoutOpen,
    setCheckoutOpen,
    canvasItems,
    rentalDuration,
    currency,
    getMonthlyTotal,
    getDiscountedTotal,
  } = useWorkspaceStore();

  const monthlyTotal = getMonthlyTotal();
  const discountedTotal = getDiscountedTotal();
  const hasMultipleItems = canvasItems.length > 1;

  if (!checkoutOpen) return null;

  return (
    <>
      {checkoutOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <div
            onClick={() => setCheckoutOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in cursor-pointer"
          />

          {/* Modal Content */}
          <div
            className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-slide-up"
            id="checkout-modal"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Review Your Setup</h2>
                <p className="text-sm text-gray-500">Ready to transform your workspace?</p>
              </div>
              <button
                onClick={() => setCheckoutOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors"
                id="close-checkout"
              >
                ✕
              </button>
            </div>

            {/* Content Body */}
            <div className="px-6 py-4 overflow-y-auto max-h-[60vh] space-y-6">
              {/* Duration Summary */}
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">Rental Plan</span>
                <span className="text-sm font-bold px-3 py-1 bg-black text-white rounded-full">
                   {rentalDuration} {rentalDuration === 1 ? "month" : "months"}
                </span>
              </div>

              {/* Product List Breakdown */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Setup Items</h3>
                {canvasItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-gray-400">{item.quantity} × {formatPrice(item.product.monthlyPrice, currency)}/mo</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900 shrink-0">
                      {formatPrice(item.product.monthlyPrice * item.quantity, currency)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Terms Checkbox Placeholder */}
              <div className="pt-2">
                 <div className="p-4 border border-blue-50 rounded-2xl bg-blue-50/20 flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 shrink-0 bg-accent-blue/10 text-accent-blue rounded flex items-center justify-center">
                       ℹ️
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">
                       Free same-day delivery and setup service in Bali (Canggu, Seminyak, Uluwatu, Ubud).
                    </p>
                 </div>
              </div>
            </div>

            {/* Footer / Total */}
            <div className="p-6 bg-gray-50 border-t border-gray-100">
               <div className="flex justify-between items-baseline mb-4">
                  <span className="text-gray-500 font-medium">Monthly Investment</span>
                  <div className="text-right">
                    {rentalDuration > 1 && (
                      <p className="text-xs text-gray-400 line-through mb-1">
                        {formatPrice(monthlyTotal, currency)}
                      </p>
                    )}
                    <p className="text-2xl font-black text-black">
                       {formatPrice(discountedTotal, currency)}
                       <span className="text-sm font-normal text-gray-400">/mo</span>
                    </p>
                  </div>
               </div>

               <button
                 className="btn-primary w-full py-4 text-lg font-bold"
                 id="final-confirm-btn"
                 onClick={() => {
                   alert("Booking initiated! Redirecting to monis.rent...");
                   setCheckoutOpen(false);
                 }}
               >
                 Confirm and Rent Setup
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
