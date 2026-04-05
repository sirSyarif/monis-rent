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
      className={`product-card group ${isInCanvas ? "product-card-selected" : ""}`}
      id={`product-${product.id}`}
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
        {product.sale && product.sale > 0 && (
          <span className="sale-badge absolute top-3 left-3">
            -{product.sale}%
          </span>
        )}
        {isInCanvas && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center animate-scale-in">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        {product.brand && (
          <p className="text-xs font-medium text-gray-400 mb-1">
            {product.brand.name}
          </p>
        )}
        <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-1.5 mb-3">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(product.monthlyPrice, currency)}
          </span>
          <span className="text-xs text-gray-400">/month</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className={`w-full text-sm font-medium py-2.5 rounded-full transition-all ${
            isInCanvas
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-black text-white hover:bg-gray-800"
          }`}
          id={`add-btn-${product.id}`}
        >
          {isInCanvas ? "Remove" : "Add to Setup"}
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
