"use client";

import Image from "next/image";

import { useWorkspaceStore } from "@/store/workspace-store";

import { type Product, getProductsByCategory } from "@/data/products";

import { formatPrice, type CurrencyCode } from "@/lib/utils";

function ProductCard({
  product,
  currency,
  isInCanvas,
  onToggle,
}: {
  product: Product;
  currency: CurrencyCode;
  isInCanvas: boolean;
  onToggle: () => void;
}) {
  const imgSrc = product.images[0] || "/images/placeholder.png";

  return (
    <div
      className={`relative bg-white border border-gray-200 rounded-xl overflow-hidden group transition-all flex flex-col h-full ${isInCanvas ? "ring-2 ring-black border-black" : "hover:border-gray-400"}`}
      id={`product-${product.id}`}
    >
      {/* Image */}
      <div className="relative w-full aspect-square bg-white p-6 pb-2">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
        {product.sale && product.sale > 0 && (
          <span className="absolute top-4 left-4 bg-[#ff4a4a] text-white text-[11px] font-bold px-2 py-0.5 rounded-full z-10">
            -{product.sale}%
          </span>
        )}
        {isInCanvas && (
          <div className="absolute top-4 right-4 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center animate-scale-in z-20 shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 pt-2 flex flex-col flex-1">
        <h3 className="text-[14px] font-bold text-[#111827] leading-tight mb-1.5 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 min-h-[36px]">
          {product.description || (product.brand && product.brand.name) || "High-quality workspace equipment."}
        </p>

        <div className="flex items-center gap-1.5 mt-3 mb-4">
          <span className="text-[11px] text-gray-500 font-medium">Checking availability</span>
          <span className="text-[10px]">👀</span>
        </div>

        <div className="mt-auto flex flex-col gap-0.5 mb-4">
          {product.sale && product.sale > 0 ? (
            <>
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] text-gray-500 font-medium whitespace-nowrap">From</span>
                <span className="text-[13px] text-gray-400 line-through decoration-gray-400 decoration-1">
                  {formatPrice(product.weeklyPrice + Math.max(1, Math.round((product.weeklyPrice * product.sale) / 100)), currency)}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-[16px] font-bold text-[#ff4a4a] leading-none">
                  {formatPrice(product.weeklyPrice, currency)}
                </span>
                <span className="text-[11px] text-gray-500 font-medium">/week</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-baseline gap-1.5 mt-4">
                <span className="text-[16px] font-bold text-[#111827] leading-none">
                    {formatPrice(product.weeklyPrice, currency)}
                </span>
                <span className="text-[11px] text-gray-500 font-medium">/week</span>
              </div>
            </>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className={`w-full text-[13px] font-semibold py-2.5 rounded-[8px] transition-all flex items-center justify-center gap-2 ${
            isInCanvas
              ? "bg-[#f1f5f9] text-[#1e293b] hover:bg-[#e2e8f0]"
              : "bg-[#111827] text-white hover:bg-[#1f2937]"
          }`}
          id={`add-btn-${product.id}`}
        >
          {!isInCanvas && (
             <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle></svg>
          )}
          {isInCanvas ? "Remove" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default function ProductSelector() {
  const {
    activeCategory,
    currency,
    isInCanvas,
    addToCanvas,
    removeFromCanvas,
  } = useWorkspaceStore();

  const products = getProductsByCategory(activeCategory);

  return (
    <section className="flex-1 min-w-0" id="product-selector">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">
          Choose your equipment
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {products.length} products available
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product, i) => (
          <div
            key={product.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
          >
            <ProductCard
              product={product}
              currency={currency}
              isInCanvas={isInCanvas(product.id)}
              onToggle={() => {
                if (isInCanvas(product.id)) {
                  removeFromCanvas(product.id);
                } else {
                  addToCanvas(product);
                }
              }}
            />
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No products in this category</p>
        </div>
      )}
    </section>
  );
}
