"use client";

import { useWorkspaceStore } from "@/store/workspace-store";
import { CATEGORY_SLUGS, CATEGORY_LABELS } from "@/data/products";

export default function CategoryBar() {
  const { activeCategory, setActiveCategory } = useWorkspaceStore();

  return (
    <nav className="gradient-nav sticky top-16 z-40" id="category-bar">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
          {CATEGORY_SLUGS.map((slug) => (
            <button
              key={slug}
              onClick={() => setActiveCategory(slug)}
              className={`category-pill ${
                activeCategory === slug ? "category-pill-active" : ""
              }`}
              id={`cat-${slug}`}
            >
              {CATEGORY_LABELS[slug]}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
