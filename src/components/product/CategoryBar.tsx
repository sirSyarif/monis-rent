"use client";

import { useState, useEffect } from "react";

import { useWorkspaceStore } from "@/store/workspace-store";

import { CATEGORY_SLUGS, CATEGORY_LABELS } from "@/data/products";

export default function CategoryBar() {
  const { activeCategory, setActiveCategory } = useWorkspaceStore();
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      
      if (currentScrollPos < 80) {
        // Always show at the top of the page
        setVisible(true);
      } else {
        // Hide when scrolling down, show when scrolling up
        const isScrollingUp = prevScrollPos > currentScrollPos;
        setVisible(isScrollingUp);
      }
      
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <nav 
      className={`gradient-nav sticky top-16 z-40 transition-all duration-300 ease-in-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`} 
      id="category-bar"
    >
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
