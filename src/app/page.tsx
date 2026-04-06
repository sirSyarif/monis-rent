"use client";

import { useEffect } from "react";

import CategoryBar from "@/components/product/CategoryBar";
import CheckoutModal from "@/components/checkout/CheckoutModal";
import Header from "@/components/layout/Header";
import PresetTemplates from "@/components/layout/PresetTemplates";
import ProductSelector from "@/components/product/ProductSelector";
import SummaryPanel from "@/components/checkout/SummaryPanel";
import WorkspaceCanvas from "@/components/builder/WorkspaceCanvas";

import { useWorkspaceStore } from "@/store/workspace-store";

export default function Home() {
  const { lastAction, clearLastAction } = useWorkspaceStore();

  useEffect(() => {
    if (lastAction) {
      const timer = setTimeout(() => {
        clearLastAction();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [lastAction, clearLastAction]);

  return (
    <div className="min-h-screen bg-page">
      <Header />
      <CategoryBar />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Toast notification */}
        {lastAction && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg animate-fade-in-up">
            {lastAction}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Product Selector & Presets (Column 7/12) */}
          <div className="lg:col-span-7">
            <ProductSelector />
            <PresetTemplates />
          </div>

          {/* Right: Preview & Summary (Column 5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-[116px]">
            <WorkspaceCanvas />
            <SummaryPanel />
          </div>
        </div>
      </main>

      <CheckoutModal />

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white mt-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-black">monis</span>
            </div>
            <p className="text-xs text-gray-400">
              Powered by{" "}
              <a
                href="https://monis.rent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-black transition-colors underline"
              >
                monis.rent
              </a>{" "}
              — Rent office equipment in Bali &amp; Chiang Mai
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
