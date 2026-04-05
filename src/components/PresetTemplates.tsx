"use client";

import { useWorkspaceStore, PRESETS } from "@/store/workspace-store";

export default function PresetTemplates() {
  const { applyPreset } = useWorkspaceStore();

  return (
    <section className="mt-12" id="presets">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Expert Recommended</h2>
          <p className="text-sm text-gray-500 mt-1">Start with a curated baseline setup</p>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {PRESETS.map((preset, i) => (
          <button
            key={preset.id}
            style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
            onClick={() => applyPreset(preset)}
            className="animate-fade-in-up flex-shrink-0 w-64 bg-white rounded-2xl border border-gray-100 p-5 text-left transition-all hover:border-black hover:shadow-md group"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{preset.emoji}</div>
            <h3 className="font-bold text-gray-900 mb-1">{preset.name}</h3>
            <p className="text-xs text-gray-500 mb-4 h-8 line-clamp-2">{preset.description}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                {preset.productIds.length} Products
              </span>
              <span className="text-xs font-semibold text-black group-hover:translate-x-1 transition-transform">
                Apply Setup →
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
