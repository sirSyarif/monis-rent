"use client";

import { useWorkspaceStore } from "@/store/workspace-store";
import { ALL_PRODUCTS, CATEGORY_SLUGS, CATEGORY_LABELS, type Product } from "@/data/products";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

export default function InteractiveCanvas() {
  const { canvasItems, addToCanvas, removeFromCanvas, activeCategory, setActiveCategory, currency, setCheckoutOpen } = useWorkspaceStore();

  const handleAddItem = (product: Product) => {
     addToCanvas(product);
  };

  const productsInView = ALL_PRODUCTS.filter(p => activeCategory === "monitors" ? ["monitors", "computer"].includes(p.primaryCategory) : p.primaryCategory === activeCategory);

  // Group canvas items logically for the scene
  const deskItem = canvasItems.find(i => i.product.slug.includes("desk") || i.product.tags?.some(t => t.name.toLowerCase() === "desk") || (i.product.primaryCategory === "furniture" && i.product.name.toLowerCase().includes("desk")));
  const chairItem = canvasItems.find(i => i.product.slug.includes("chair") || i.product.tags?.some(t => t.name.toLowerCase() === "chair") || (i.product.primaryCategory === "furniture" && i.product.name.toLowerCase().includes("chair")));
  
  // Monitors
  const monitors = canvasItems.filter(i => i.product.primaryCategory === "monitors" && i !== deskItem && i !== chairItem);
  
  // Accessories (keyboards, mice, smart home, decor)
  const accessories = canvasItems.filter(i => i !== deskItem && i !== chairItem && !monitors.includes(i));

  // Determine positions for monitors depending on count
  const getMonitorPosition = (index: number, total: number) => {
     if (total === 1) return { left: '50%', transform: 'translateX(-50%)' };
     if (total === 2) return { left: index === 0 ? '30%' : '70%', transform: 'translateX(-50%)' };
     if (total === 3) return { left: index === 0 ? '20%' : index === 1 ? '50%' : '80%', transform: 'translateX(-50%)' };
     // fallback
     return { left: `${20 + (index * 20)}%`, transform: 'translateX(-50%)' };
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-page border-t border-gray-100">
      {/* Left Sidebar Catalog */}
      <aside className="w-80 bg-white border-r border-gray-100 flex flex-col shrink-0 z-50 shadow-sm">
         <div className="p-4 border-b border-gray-100">
           <h2 className="text-lg font-bold text-gray-900">Add Equipment</h2>
           <p className="text-xs text-gray-500">Pick items to build your workspace</p>
         </div>

         {/* Categories Tab Selector */}
         <div className="flex overflow-x-auto p-2 gap-1 border-b border-gray-100 scrollbar-hide shrink-0">
           {CATEGORY_SLUGS.map(slug => (
             <button
                key={slug}
                onClick={() => setActiveCategory(slug as any)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-colors ${
                  activeCategory === slug ? "bg-black text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
             >
               {CATEGORY_LABELS[slug]}
             </button>
           ))}
         </div>

         {/* Product List */}
         <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {productsInView.map((p) => (
               <button
                 key={p.id}
                 onClick={() => handleAddItem(p)}
                 className="w-full flex items-center gap-3 p-2 rounded-xl border border-gray-100 hover:border-black transition-colors bg-white group text-left"
               >
                 <div className="w-16 h-16 bg-gray-50 rounded-lg p-1 shrink-0 flex items-center justify-center">
                    <Image src={p.images[0]} alt={p.name} width={60} height={60} className="object-contain group-hover:scale-110 transition-transform mix-blend-multiply" />
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 line-clamp-2 leading-tight">{p.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{formatPrice(p.monthlyPrice, currency)}/mo</p>
                 </div>
                 <div className="w-6 h-6 rounded-full bg-gray-50 text-gray-400 group-hover:bg-black group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                   +
                 </div>
               </button>
            ))}
            {productsInView.length === 0 && (
               <div className="p-8 text-center text-gray-400 text-sm">No items found.</div>
            )}
         </div>
      </aside>

      {/* Main Studio Canvas Configurator */}
      <main className="relative flex-1 bg-[#F9FAFB] overflow-hidden flex flex-col items-center justify-center">
         
         <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center pointer-events-none z-10 w-full">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Design Your Workspace!</h1>
            <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-widest">— Create Your Perfect Setup —</p>
         </div>

         {/* The 3D/Stage wrapper */}
         <div className="relative w-full max-w-5xl aspect-video mt-10">
            {/* Floor perspective hint */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[30%] bg-white rounded-[100%] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.02)] -z-10 pointer-events-none" />

            {/* Stage: DESK */}
            {deskItem ? (
               <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[350px] z-10 group flex items-center justify-center">
                 <Image src={deskItem.product.images[0]} alt="Desk" fill className="object-contain mix-blend-multiply" />
                 <button onClick={() => removeFromCanvas(deskItem.product.id)} className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 z-50 flex items-center justify-center shadow-md transition-opacity">✕</button>
               </div>
            ) : (
               <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[150px] border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 font-bold bg-white/50 z-10 p-4 shadow-sm border-spacing-4">
                  <span className="bg-white px-4 py-2 rounded shadow-sm opacity-80">+ Pick a Desk from Furniture</span>
               </div>
            )}

            {/* Stage: MONITORS (sitting on desk) */}
            <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] z-20 pointer-events-none">
               {monitors.map((m, idx) => (
                  <div key={m.product.id} className="absolute top-0 w-[280px] h-[250px] group pointer-events-auto flex items-center justify-center transition-all duration-300" style={getMonitorPosition(idx, monitors.length)}>
                     <Image src={m.product.images[0]} alt="Monitor" fill className="object-contain mix-blend-multiply drop-shadow-sm" />
                     <button onClick={() => removeFromCanvas(m.product.id)} className="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 z-50 flex items-center justify-center shadow-md transition-opacity">✕</button>
                     {/* Quantity badge if multiple of the exact same monitor */}
                     {m.quantity > 1 && <div className="absolute -top-2 -left-2 w-6 h-6 bg-black text-white text-xs font-bold rounded-full flex items-center justify-center z-50">{m.quantity}</div>}
                  </div>
               ))}
               {monitors.length === 0 && deskItem && (
                  <div className="absolute top-[80px] left-1/2 -translate-x-1/2 pointer-events-auto">
                     <span className="text-gray-400 border border-dashed border-gray-300 bg-white/50 px-4 py-2 rounded-lg font-bold shadow-sm">+ Add Monitor</span>
                  </div>
               )}
            </div>

            {/* Stage: ACCESSORIES (spread across front desk surface) */}
            <div className="absolute bottom-[40%] left-1/2 -translate-x-1/2 w-[500px] h-[100px] z-30 pointer-events-none flex flex-wrap items-center justify-center gap-4">
               {accessories.map((acc) => (
                  <div key={acc.product.id} className="relative w-24 h-24 sm:w-32 sm:h-32 group pointer-events-auto flex items-center justify-center transition-transform hover:scale-110">
                     <Image src={acc.product.images[0]} alt={acc.product.name} fill className="object-contain mix-blend-multiply" />
                     <button onClick={() => removeFromCanvas(acc.product.id)} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 z-50 flex items-center justify-center shadow-md transition-opacity text-[10px]">✕</button>
                     {acc.quantity > 1 && <div className="absolute -top-1 -left-1 w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center z-50">{acc.quantity}</div>}
                  </div>
               ))}
            </div>

            {/* Stage: CHAIR (in front of desk) */}
            {chairItem ? (
               <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[350px] h-[450px] z-50 group flex items-end justify-center pointer-events-auto">
                 <Image src={chairItem.product.images[0]} alt="Chair" fill className="object-contain mix-blend-multiply drop-shadow-xl" />
                 <button onClick={() => removeFromCanvas(chairItem.product.id)} className="absolute top-1/4 right-[20%] w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 z-50 flex items-center justify-center shadow-md transition-opacity">✕</button>
               </div>
            ) : (
               deskItem && (
                  <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[200px] h-[100px] border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 font-bold bg-white/50 z-50 p-4 shadow-sm">
                     <span className="bg-white px-3 py-1 rounded shadow-sm text-sm">+ Add Chair</span>
                  </div>
               )
            )}
         </div>

         {/* Bottom Action Footer */}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-full shadow-xl border border-gray-100 p-2 px-6 flex items-center gap-6 z-50">
            <div className="text-sm font-bold text-gray-900">
               {canvasItems.length} Items Selected
            </div>
            {canvasItems.length > 0 && (
              <button onClick={() => setCheckoutOpen(true)} className="btn-primary py-2 px-8 shadow-md animate-fade-in text-sm uppercase tracking-wide">
                 Ready to Rent?
              </button>
            )}
         </div>
      </main>
    </div>
  );
}
