"use client";

import { useWorkspaceStore, PRESETS } from "@/store/workspace-store";

export default function PresetTemplates() {
  const { applyPreset } = useWorkspaceStore();

  return (
    <section className="mt-8" id="presets">
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-900 leading-tight">Expert Recommended</h2>
        <p className="text-[13px] text-gray-500 mt-0.5">Start with a curated baseline setup</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PRESETS.map((preset, i) => (
          <button
            key={preset.id}
            style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
            onClick={() => applyPreset(preset)}
            className="animate-fade-in-up bg-white rounded-xl border border-gray-200 p-3.5 flex flex-col text-left transition-all hover:border-[#111827] hover:shadow-sm group h-full"
          >
            <h3 className="font-bold text-[14px] text-gray-900 mb-1 leading-tight">{preset.name}</h3>
            <p className="text-[12px] text-gray-500 mb-3 line-clamp-1">{preset.description}</p>
            
            <div className="flex items-center justify-between mt-auto w-full">
              <span className="text-[11px] font-semibold text-gray-400">
                {preset.productIds.length} ITEMS
              </span>
              <span className="text-[12px] font-bold text-[#111827] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                Apply <span className="text-[10px]">→</span>
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
