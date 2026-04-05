"use client";

import { useWorkspaceStore, PRESETS } from "@/store/workspace-store";
import { ALL_PRODUCTS, CATEGORY_SLUGS, CATEGORY_LABELS, type Product } from "@/data/products";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { DraggableItem } from "./DraggableItem";

export default function InteractiveCanvas() {
  const { canvasItems, addToCanvas, removeFromCanvas, activeCategory, setActiveCategory, currency, setCheckoutOpen, setItemPosition, activePresetId, applyPreset, clearCanvas } = useWorkspaceStore();

  const handleAddItem = (product: Product) => {
     addToCanvas(product);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    if (!active) return;
    
    const productId = parseInt(active.id as string, 10);
    const item = canvasItems.find(i => i.product.id === productId);
    
    if (item) {
      const currentPos = item.position || { x: 0, y: 0 };
      setItemPosition(productId, {
        x: currentPos.x + delta.x,
        y: currentPos.y + delta.y,
      });
    }
  };

  const productsInView = ALL_PRODUCTS.filter(p => activeCategory === "monitors" ? ["monitors", "computer"].includes(p.primaryCategory) : p.primaryCategory === activeCategory);

  // Group canvas items logically for the scene
  const deskItem = canvasItems.find(i => i.product.slug.endsWith("-desk"));
  const chairItem = canvasItems.find(i => i.product.slug.includes("chair") || i.product.tags?.some(t => t.name.toLowerCase() === "chair") || (i.product.primaryCategory === "furniture" && i.product.name.toLowerCase().includes("chair")));
  
  // Monitors
  const monitors = canvasItems.filter(i => i.product.primaryCategory === "monitors" && i !== deskItem && i !== chairItem);

   // Structured Zones — matching actual primaryCategory values (excluding monitors + furniture)
   const zoneOfficeAcc = canvasItems.filter(i => i.product.primaryCategory === "office-accessories" && i !== deskItem && i !== chairItem);
   const zoneSmartHome = canvasItems.filter(i => i.product.primaryCategory === "smart-home");
   const zoneGaming = canvasItems.filter(i => i.product.primaryCategory === "gaming");
   const zoneHealthFitness = canvasItems.filter(i => i.product.primaryCategory === "health-and-fitness");
   const zoneAudioVideo = canvasItems.filter(i => i.product.primaryCategory === "audio-and-video");
   const zoneComputer = canvasItems.filter(i => i.product.primaryCategory === "computer");

  // Determine the best image to showcase in the interactive workshop
  const getProductImage = (product: Product) => {
     // Check if we have a specialized local "clean" image for the canvas
     const localEnhancedSlugs = ['adjustable-wooden-desk', 'electrical-adjustable-desk'];
     if (localEnhancedSlugs.includes(product.slug)) {
        return `/images/canvas/${product.slug}.png`;
     }
     // Fallback to standard product image
     return product.images[0];
  };

   // Determine positions for monitors depending on count — uses marginLeft instead of transform to avoid stacking context
   const getMonitorPosition = (index: number, total: number): React.CSSProperties => {
      if (total === 1) return { left: '50%', marginLeft: '-140px' };
      if (total === 2) return { left: index === 0 ? '30%' : '70%', marginLeft: '-140px' };
      if (total === 3) return { left: index === 0 ? '20%' : index === 1 ? '50%' : '80%', marginLeft: '-140px' };
      // fallback
      return { left: `${20 + (index * 20)}%`, marginLeft: '-140px' };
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
         <div className="flex overflow-x-auto p-2 pb-3 gap-1 border-b border-gray-100 shrink-0 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full">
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
         <div className="flex-1 overflow-y-auto p-3 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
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
      <DndContext onDragEnd={handleDragEnd}>
        <main 
          className="relative flex-1 overflow-hidden flex flex-col items-center justify-end"
          style={{ 
             backgroundImage: "url('/images/canvas/workshop_background-1.png')", 
             backgroundSize: "cover", 
             backgroundPosition: "center" 
          }}
        >
           {/* Floating Package Selector */}
           <div className="absolute top-8 left-1/2 -translate-x-1/2 z-[100] bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 flex items-center px-16 py-4 gap-16 font-medium text-sm text-gray-700 pointer-events-auto transition-all">
              {PRESETS.map((preset) => {
                const isActive = activePresetId === preset.id;
                return (
                  <button 
                    key={preset.id} 
                    onClick={() => applyPreset(preset)}
                    className={`relative whitespace-nowrap transition-colors ${isActive ? 'text-[#60A5FA]' : 'hover:text-gray-900'}`}
                  >
                    {preset.name}
                    {isActive && <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#60A5FA] rounded-full" />}
                  </button>
                );
              })}
           </div>
   
           {/* The 3D/Stage wrapper */}
           <div className="relative w-full max-w-6xl aspect-video px-4">
              {/* === LAYER 1: DESK (uses <img> with fixed height for predictable positioning) === */}
              {deskItem ? (
                 <div className="absolute bottom-0 left-1/3 -translate-x-1/2 w-[1000px] h-[350px] group">
                   <img src={getProductImage(deskItem.product)} alt="Desk" className="w-full h-full object-contain object-bottom mix-blend-multiply" />
                   <button onClick={() => removeFromCanvas(deskItem.product.id)} className="absolute top-[10%] right-[10%] w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity" style={{zIndex:99}}>✕</button>
                 </div>
              ) : (
                 <div className="absolute bottom-[8%] left-1/3 -translate-x-1/2 w-[65%] h-[80px] border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 font-bold bg-white/50 p-4 shadow-sm">
                    <span className="bg-white px-4 py-2 rounded shadow-sm opacity-80">+ Pick a Desk from Furniture</span>
                 </div>
              )}

              {/* === LAYER 2: MONITORS — sibling of desk, no z-index, no transform for proper blend === */}
              {/* Desk is 400px tall, bottom-0. Tabletop ~35% from top = 260px from bottom */}
              <div className="absolute pointer-events-none" style={{ bottom: '270px', left: 'calc(33% - 400px)', width: '800px', height: '300px' }}>
                 {monitors.map((m, idx) => (
                    <div key={m.product.id} className="absolute bottom-0 w-[280px] h-[260px] group pointer-events-auto" style={getMonitorPosition(idx, monitors.length)}>
                       <img src={getProductImage(m.product)} alt="Monitor" className="w-full h-full object-contain object-bottom mix-blend-multiply pointer-events-none" />
                       <button onClick={() => removeFromCanvas(m.product.id)} className="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity" style={{zIndex:99}}>✕</button>
                       {m.quantity > 1 && <div className="absolute -top-2 -left-2 w-6 h-6 bg-black text-white text-xs font-bold rounded-full flex items-center justify-center" style={{zIndex:99}}>{m.quantity}</div>}
                    </div>
                 ))}
                 {monitors.length === 0 && deskItem && (
                    <div className="absolute bottom-20 pointer-events-auto" style={{ left: 'calc(33% - 60px)' }}>
                       <span className="text-gray-400 border border-dashed border-gray-300 bg-white/50 px-4 py-2 rounded-lg font-bold shadow-sm">+ Add Monitor!</span>
                    </div>
                 )}
              </div>

              {/* === LAYER 3: ZONE BOXES — right side, matching actual categories === */}
              <div className="absolute bottom-[2%] right-[2%] flex flex-col gap-1.5 pointer-events-none">
                 {([
                    { label: "Office Accessories", items: zoneOfficeAcc },
                    { label: "Smart Home", items: zoneSmartHome },
                    { label: "Audio & Video", items: zoneAudioVideo },
                    { label: "Gaming", items: zoneGaming },
                    { label: "Computer", items: zoneComputer },
                    { label: "Health & Fitness", items: zoneHealthFitness },
                 ] as const).map(({ label, items }) => (
                    <div key={label} className="w-[240px] min-h-[75px] border-2 border-dashed border-gray-300/80 rounded-xl flex flex-wrap content-start items-center p-3 gap-3 bg-white/40 pointer-events-none">
                       {items.length === 0 && <span className="w-full text-center text-gray-500 font-bold text-xs uppercase my-auto">+ {label}</span>}
                       {items.map((acc) => (
                          <div key={acc.product.id} className="relative w-12 h-12 pointer-events-none">
                             <DraggableItem item={acc} className="w-full h-full group pointer-events-auto flex items-center justify-center">
                               <img src={getProductImage(acc.product)} alt={acc.product.name} className="w-full h-full object-contain pointer-events-none" />
                               <button onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); removeFromCanvas(acc.product.id); }} className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity text-[8px] hover:bg-red-600" style={{zIndex:99, transform: `scale(${1 / (acc.scale ?? 1)})`}}>✕</button>
                               {acc.quantity > 1 && <div className="absolute -top-1 -left-1 w-4 h-4 bg-black text-white text-[8px] font-bold rounded-full flex items-center justify-center" style={{zIndex:99, transform: `scale(${1 / (acc.scale ?? 1)})`}}>{acc.quantity}</div>}
                             </DraggableItem>
                          </div>
                       ))}
                    </div>
                 ))}
              </div>

              {/* === LAYER 4: CHAIR (in front of desk) === */}
              {chairItem ? (
                 <div className="absolute bottom-[-120px] flex items-end justify-center pointer-events-none" style={{ left: 'calc(20% - 210px)', width: '700px', height: '1000px' }}>
                   <img src={getProductImage(chairItem.product)} alt="Chair" className="w-full h-full object-contain object-bottom mix-blend-multiply pointer-events-none" />
                   {/* Focused hitbox for the chair seat that doesn't overlap the desk items above it */}
                   <div className="absolute bottom-[100px] w-[250px] h-[250px] pointer-events-auto group flex justify-center items-center">
                      <button onClick={() => removeFromCanvas(chairItem.product.id)} className="w-10 h-10 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity pointer-events-auto" style={{zIndex:99}}>✕</button>
                   </div>
                 </div>
              ) : (
                 deskItem && (
                    <div className="absolute bottom-[-120px] border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 font-bold bg-white/50 p-4 shadow-sm" style={{ left: 'calc(33% - 125px)', width: '250px', height: '120px' }}>
                       <span className="bg-white px-3 py-1 rounded shadow-sm text-sm">+ Add Chair</span>
                    </div>
                 )
              )}
           </div>

          {/* Bottom Action Footer */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-full shadow-xl border border-gray-100 p-2 px-6 flex items-center gap-6 z-50">
             <div className="text-sm font-bold text-gray-900 flex items-center">
                {canvasItems.length} Items Selected
                {canvasItems.length > 0 && (
                  <button onClick={clearCanvas} className="ml-4 text-[10px] uppercase font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full transition-colors">
                     Reset
                  </button>
                )}
             </div>
            {canvasItems.length > 0 && (
              <button onClick={() => setCheckoutOpen(true)} className="btn-primary py-2 px-8 shadow-md animate-fade-in text-sm uppercase tracking-wide">
                 Ready to Rent?
              </button>
            )}
         </div>
        </main>
      </DndContext>
    </div>
  );
}
