"use client";

import Image from "next/image";
import { useWorkspaceStore } from "@/store/workspace-store";

export default function WorkspaceCanvas() {
  const { canvasItems } = useWorkspaceStore();

  // Find primary items for specialized positioning if needed
  const desk = canvasItems.find((item) =>
    item.product.tags.some((tag) => tag.name.toLowerCase() === "desk") ||
    item.product.primaryCategory === "furniture" && item.product.slug.includes("desk")
  );

  const chair = canvasItems.find((item) =>
    item.product.tags.some((tag) => tag.name.toLowerCase() === "chair") ||
    item.product.primaryCategory === "furniture" && item.product.slug.includes("chair")
  );

  // Group everything else as accessories
  const accessories = canvasItems.filter(
    (item) => item.product.id !== desk?.product.id && item.product.id !== chair?.product.id
  );

  return (
    <div
      className="relative w-full aspect-[16/10] bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm"
      id="workspace-canvas"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="black"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main Layers */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        {canvasItems.length === 0 ? (
          <div className="text-center animate-scale-in">
            <div className="text-6xl mb-4">🏗️</div>
            <h3 className="text-xl font-bold text-gray-900">
              Your Workspace Awaits
            </h3>
            <p className="text-gray-400 mt-2">
              Select equipment to see your setup come to life
            </p>
          </div>
        ) : (
          <div className="relative w-full h-full flex flex-wrap items-center justify-center gap-4 content-center">
            {canvasItems.map((item) => (
              <div
                key={item.product.id}
                className="relative group cursor-move animate-fade-in-up"
              >
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48">
                  {/* The user will fill these canvasImage paths later. 
                      For now we'll show a nice card or a placeholder if the image fails. */}
                  <div className="w-full h-full p-2 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center group-hover:border-black transition-colors">
                    <Image
                      src={item.product.images[0]} // Using real images for now as a fallback
                      alt={item.product.name}
                      width={200}
                      height={200}
                      className="object-contain w-full h-full drop-shadow-md"
                      // Fallback logic for canvasImage could be here
                    />
                    <div className="absolute top-2 right-2 w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {item.quantity}
                    </div>
                  </div>
                </div>
                
                {/* Tooltip on hover */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {item.product.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Overlay */}
      <div className="absolute bottom-4 right-4 flex gap-2">
         <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-gray-100 text-[10px] font-medium text-gray-500">
           {canvasItems.length} Products in Setup
         </div>
      </div>
    </div>
  );
}
