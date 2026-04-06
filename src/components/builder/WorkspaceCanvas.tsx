"use client";

import Image from "next/image";
import Link from "next/link";

import { useWorkspaceStore } from "@/store/workspace-store";

export default function WorkspaceCanvas() {
  const { canvasItems } = useWorkspaceStore();

  return (
    <div
      className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[450px] bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm flex flex-col items-center justify-center p-10 lg:p-14 transition-colors hover:border-gray-200"
      id="workspace-cta"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid-cta" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-cta)" />
        </svg>
      </div>

      {canvasItems.length === 0 ? (
        <div className="relative text-center z-10">
          <div className="text-6xl mb-4">🏗️</div>
          <h3 className="text-xl font-bold text-gray-900">Your Workspace Awaits</h3>
          <p className="text-gray-400 mt-2 max-w-sm mx-auto mb-6">
            Select equipment to see your setup come to life, or open the interactive builder to design freely.
          </p>
        </div>
      ) : (
        <div className="relative z-10 flex flex-wrap justify-center gap-2 mb-6 max-w-sm">
          {canvasItems.slice(0, 4).map((item) => (
             <div key={item.product.id} className="relative w-16 h-16 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center p-2 shadow-sm">
                <Image src={item.product.images[0]} alt={item.product.name} width={40} height={40} className="object-contain w-full h-full" />
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {item.quantity}
                </span>
             </div>
          ))}
          {canvasItems.length > 4 && (
             <div className="w-16 h-16 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold text-gray-500">+{canvasItems.length - 4}</span>
             </div>
          )}
        </div>
      )}
      
      <Link href="/builder" className="relative z-10 btn-primary text-base px-8 py-3.5 w-full sm:w-auto mt-auto sm:mt-0">
        Design Your Workspace! ✨
      </Link>
    </div>
  );
}
