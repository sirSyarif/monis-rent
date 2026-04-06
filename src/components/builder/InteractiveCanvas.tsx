"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  DndContext, 
  DragEndEvent, 
  PointerSensor, 
  useSensor, 
  useSensors,
  useDroppable,
  DragOverlay,
  pointerWithin,
} from "@dnd-kit/core";

import { useWorkspaceStore, PRESETS } from "@/store/workspace-store";
import { ALL_PRODUCTS, CATEGORY_SLUGS, CATEGORY_LABELS, type Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

import { DraggableItem } from "./DraggableItem";
import { DraggableCatalogItem } from "./DraggableCatalogItem";

export default function InteractiveCanvas() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Using getState() inside handlers to ensure we always have the freshest store instance
  const { canvasItems, activeCategory, setActiveCategory, currency, setCheckoutOpen, activePresetId, applyPreset, clearCanvas } = useWorkspaceStore();

  const handleAddItem = (product: Product) => {
     useWorkspaceStore.getState().addToCanvas(product);
  };

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleDragStart = (event: any) => {
    const { active } = event;
    const activeId = active.id.toString();
    if (activeId.startsWith("catalog-")) {
      const productId = parseInt(activeId.replace("catalog-", ""), 10);
      const product = ALL_PRODUCTS.find(p => p.id === productId);
      if (product) setActiveProduct(product);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    setActiveProduct(null);
    if (!active) return;
    
    // 1. Handling drops from the Catalog Sidebar
    if (typeof active.id === 'string' && active.id.startsWith('catalog-')) {
       const productId = parseInt(active.id.replace('catalog-', ''), 10);
       const product = ALL_PRODUCTS.find(p => p.id === productId);
       
       if (product) {
          const isMonitor = product.primaryCategory === 'monitors';
          const isChair = product.slug.includes("chair") || product.tags?.some(t => t.name.toLowerCase() === "chair") || (product.primaryCategory === "furniture" && product.name.toLowerCase().includes("chair"));
          const isDesk = product.slug.includes("desk") || product.tags?.some(t => t.name.toLowerCase() === "desk") || (product.primaryCategory === "furniture" && product.name.toLowerCase().includes("desk"));

          if (isMonitor || isChair || isDesk) {
            useWorkspaceStore.getState().addToCanvas(product);
          } else {
            useWorkspaceStore.getState().addToCanvas(product, { x: 0, y: 0 });
          }
       }
       return;
    }

    // 2. Handling movement of existing canvas items
    const productId = parseInt(active.id as string, 10);
    const existingItems = useWorkspaceStore.getState().canvasItems;
    const item = existingItems.find(i => i.product.id === productId);
    
    if (item) {
      const currentPos = item.position || { x: 0, y: 0 };
      useWorkspaceStore.getState().setItemPosition(productId, {
        x: currentPos.x + delta.x,
        y: currentPos.y + delta.y,
      });
    }
  };

  const { setNodeRef: setCanvasDroppableRef } = useDroppable({
    id: 'canvas-droppable',
  });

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
     const localEnhancedSlugs = ['adjustable-wooden-desk', 'electrical-adjustable-desk'];
     if (localEnhancedSlugs.includes(product.slug)) {
        return `/images/canvas/${product.slug}.png`;
     }
     return product.images[0];
  };

   const getMonitorPosition = (index: number, total: number): React.CSSProperties => {
      if (total === 1) return { left: '50%', marginLeft: '-140px' };
      if (total === 2) return { left: index === 0 ? '30%' : '70%', marginLeft: '-140px' };
      if (total === 3) return { left: index === 0 ? '20%' : index === 1 ? '50%' : '80%', marginLeft: '-140px' };
      return { left: `${20 + (index * 20)}%`, marginLeft: '-140px' };
   };

  const removeFromCanvas = (id: number) => useWorkspaceStore.getState().removeFromCanvas(id);

  return (
    <DndContext 
      sensors={sensors} 
      onDragStart={handleDragStart} 
      onDragEnd={handleDragEnd} 
      autoScroll={false}
      collisionDetection={pointerWithin}
    >
      <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-page border-t border-gray-100 relative">
        
        {/* Sidebar Overlay Drawer */}
        <div className={`absolute inset-0 z-[200] transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} ${activeProduct ? 'pointer-events-none' : ''}`}>
          <div className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity ${activeProduct ? 'opacity-0' : 'opacity-100'}`} onClick={() => setIsSidebarOpen(false)} />
          <aside className={`absolute top-0 left-0 bottom-0 w-[320px] sm:w-[380px] bg-white border-r border-gray-100 flex flex-col shadow-2xl transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} pointer-events-auto`}>
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Add Equipment</h2>
                <p className="text-xs text-gray-500">Drag and Resize product on your own</p>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex justify-center items-center font-bold hover:bg-gray-200 hover:text-black">✕</button>
            </div>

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

           <div className="flex-1 overflow-y-auto p-3 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
              {productsInView.map((p) => (
                 <DraggableCatalogItem key={p.id} product={p}>
                   <button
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
                 </DraggableCatalogItem>
              ))}
              {productsInView.length === 0 && (
                 <div className="p-8 text-center text-gray-400 text-sm">No items found.</div>
              )}
           </div>
        </aside>
      </div>

        <main 
          ref={setCanvasDroppableRef}
          className="relative flex-1 overflow-hidden"
          style={{ 
             backgroundImage: "url('/images/canvas/workshop_background-1.png')", 
             backgroundSize: "cover", 
             backgroundPosition: "center"
          }}
        >
           <div className="absolute inset-0 z-[100] pointer-events-none">
             <div className="absolute inset-x-0 top-4 sm:top-8 px-4 flex items-center justify-between sm:justify-center gap-2 sm:gap-0">
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="sm:absolute sm:left-4 md:left-8 shrink-0 bg-white text-gray-900 font-bold p-3 sm:px-5 sm:py-3.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 flex items-center gap-2 pointer-events-auto hover:bg-gray-50 transition-colors"
                  aria-label="Open Equipment Catalog"
                >
                  <span className="text-xl sm:text-lg leading-none">☰</span>
                  <span className="text-sm hidden sm:inline tracking-tight">Equipment Catalog</span>
                </button>

                <div className="flex-1 sm:flex-none bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 flex items-center px-4 sm:px-12 py-3 sm:py-3.5 gap-6 sm:gap-12 font-medium text-[11px] sm:text-[13px] text-gray-700 pointer-events-auto transition-all overflow-x-auto scrollbar-hide">
                   {PRESETS.map((preset) => {
                     const isActive = activePresetId === preset.id;
                     return (
                       <button 
                         key={preset.id} 
                         onClick={() => applyPreset(preset)}
                         className={`relative whitespace-nowrap transition-colors py-0.5 ${isActive ? 'text-[#60A5FA]' : 'hover:text-gray-900'}`}
                       >
                         {preset.name}
                         {isActive && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#60A5FA] rounded-full" />}
                       </button>
                     );
                   })}
                </div>
             </div>

               <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-gray-100 p-1.5 sm:p-2 pr-1.5 sm:pr-2 flex items-center gap-2 sm:gap-6 pointer-events-auto transition-all w-max max-w-[95vw]">
                  <div className="pl-4 sm:pl-6 text-[11px] sm:text-sm font-extrabold text-gray-900 flex flex-col sm:flex-row sm:items-center leading-tight">
                     <span className="whitespace-nowrap">{canvasItems.length} Items</span>
                     <span className="sm:ml-1 hidden sm:inline">Selected</span>
                  </div>

                  {canvasItems.length > 0 && (
                    <button onClick={clearCanvas} className="text-[9px] sm:text-[10px] uppercase font-black text-red-500 hover:text-red-700 hover:bg-red-100 px-3 py-2 sm:py-2.5 rounded-full transition-colors">
                       RESET
                    </button>
                  )}

                  {canvasItems.length > 0 && (
                    <button 
                      onClick={() => setCheckoutOpen(true)} 
                      className="bg-black text-white w-16 h-16 sm:w-auto sm:h-auto sm:py-3 sm:px-10 rounded-full shadow-lg flex flex-col items-center justify-center sm:block animate-fade-in text-[9px] sm:text-sm font-black uppercase tracking-tighter sm:tracking-widest leading-[1.1] sm:leading-normal"
                    >
                       <span className="sm:hidden">RENT?</span>
                       <span className="hidden sm:inline">Ready to Rent?</span>
                    </button>
                  )}
               </div>
           </div>
   
            <div className="absolute inset-0 overflow-x-auto overflow-y-hidden flex flex-col justify-end custom-scrollbar">
               <div className="relative min-w-[1200px] w-full max-w-[1600px] h-full mx-auto">
              {deskItem ? (
                 <div className="absolute bottom-0 left-1/3 -translate-x-1/2 w-[1000px] h-[350px] group">
                   <img src={getProductImage(deskItem.product)} alt="Desk" className="w-full h-full object-contain object-bottom mix-blend-multiply" />
                   <button onClick={() => removeFromCanvas(deskItem.product.id)} className="absolute top-[10%] right-[10%] w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity" style={{zIndex:99}}>✕</button>
                 </div>
              ) : (
                 <div 
                  className="absolute bottom-[8%] left-1/3 -translate-x-1/2 w-[65%] h-[80px] border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center text-gray-900 font-bold bg-white/70 p-4 shadow-md cursor-pointer hover:bg-white/90 transition-colors" 
                  onClick={() => {
                     setIsSidebarOpen(true)
                     setActiveCategory('furniture')
                  }}>
                    <span className="px-5 py-2.5">+ Pick a Desk from Furniture</span>
                 </div>
              )}

              <div className="absolute pointer-events-none" style={{ bottom: '270px', left: 'calc(33% - 400px)', width: '800px', height: '300px' }}>
                 {monitors.map((m, idx) => (
                    <div key={m.product.id} className="absolute bottom-0 w-[280px] h-[260px] group pointer-events-auto" style={getMonitorPosition(idx, monitors.length)}>
                       <img src={getProductImage(m.product)} alt="Monitor" className="w-full h-full object-contain object-bottom mix-blend-multiply pointer-events-none" />
                       <button onClick={() => removeFromCanvas(m.product.id)} className="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transition-opacity" style={{zIndex:99}}>✕</button>
                       {m.quantity > 1 && <div className="absolute -top-2 -left-2 w-6 h-6 bg-black text-white text-xs font-bold rounded-full flex items-center justify-center" style={{zIndex:99}}>{m.quantity}</div>}
                    </div>
                 ))}
                 {monitors.length === 0 && deskItem && (
                    <div 
                     className="absolute bottom-20 pointer-events-auto cursor-pointer group" 
                     style={{ left: 'calc(33% - 60px)' }}
                     onClick={() => {
                        setIsSidebarOpen(true)
                        setActiveCategory('monitors')
                     }}>
                       <span className="text-gray-900 border border-dashed border-gray-400 bg-white/70 px-5 py-2.5 rounded-xl font-extrabold shadow-md hover:bg-white/90 transition-colors inline-block">+ Add Monitor!</span>
                    </div>
                 )}
              </div>

               <div className="absolute bottom-[2%] right-[2%] flex flex-col gap-1.5 pointer-events-none">
                  {([
                     { label: "Office Accessories", items: zoneOfficeAcc, key: 'office-accessories' },
                     { label: "Smart Home", items: zoneSmartHome, key: 'smart-home' },
                     { label: "Audio & Video", items: zoneAudioVideo, key: 'audio-and-video' },
                     { label: "Gaming", items: zoneGaming, key: 'gaming' },
                     { label: "Computer", items: zoneComputer, key: 'computer' },
                     { label: "Health & Fitness", items: zoneHealthFitness, key: 'health-and-fitness' },
                  ] as const).map(({ label, items, key }) => (
                    <div key={label} className="w-[240px] min-h-[75px] border-2 border-dashed border-gray-400/80 rounded-xl flex flex-col justify-center items-center p-3 bg-white/60 pointer-events-auto cursor-pointer hover:bg-white/80 transition-all group" onClick={() => {
                     setIsSidebarOpen(true)
                     setActiveCategory(key as any)
                    }}>
                       {items.length === 0 && (
                        <div className="flex flex-col items-center">
                          <span className="text-gray-900 font-extrabold text-[10px] sm:text-xs uppercase tracking-tight">+ Add {label}</span>
                          <span className="text-[9px] text-gray-600 font-medium mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center leading-none">
                            (Drag items from catalog)
                          </span>
                        </div>
                       )}
                       <div className="flex flex-wrap content-start items-center gap-3">
                        {items.map((acc) => (
                           <div key={acc.product.id} className="relative w-12 h-12 pointer-events-none">
                              <DraggableItem item={acc} className="w-full h-full group/item pointer-events-auto flex items-center justify-center">
                                <img src={getProductImage(acc.product)} alt={acc.product.name} className="w-full h-full object-contain pointer-events-none" />
                                <button onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); removeFromCanvas(acc.product.id); }} className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover/item:opacity-100 flex items-center justify-center shadow-md transition-opacity text-[8px] hover:bg-red-600" style={{zIndex:99, transform: `scale(${1 / (acc.scale ?? 1)})`}}>✕</button>
                                {acc.quantity > 1 && <div className="absolute -top-1 -left-1 w-4 h-4 bg-black text-white text-[8px] font-bold rounded-full flex items-center justify-center" style={{zIndex:99, transform: `scale(${1 / (acc.scale ?? 1)})`}}>{acc.quantity}</div>}
                              </DraggableItem>
                           </div>
                        ))}
                       </div>
                    </div>
                  ))}
               </div>

              {chairItem ? (
                 <div className="absolute bottom-[-120px] flex items-end justify-center pointer-events-none" style={{ left: 'calc(20% - 210px)', width: '700px', height: '1000px' }}>
                   <img src={getProductImage(chairItem.product)} alt="Chair" className="w-full h-full object-contain object-bottom mix-blend-multiply pointer-events-none" />
                    <div className="absolute bottom-[100px] w-[250px] h-[250px] pointer-events-auto group/chair flex justify-center items-center">
                       <button onClick={() => removeFromCanvas(chairItem.product.id)} className="w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover/chair:opacity-100 flex items-center justify-center shadow-md transition-opacity pointer-events-auto" style={{zIndex:99}}>✕</button>
                    </div>
                 </div>
              ) : (
                 deskItem && (
                    <div 
                     className="absolute bottom-[-120px] border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center text-black font-extrabold bg-white/70 p-4 shadow-md cursor-pointer hover:bg-white/90 transition-colors" 
                     style={{ left: 'calc(33% - 125px)', width: '250px', height: '120px' }}
                     onClick={() => {
                        setIsSidebarOpen(true)
                        setActiveCategory('furniture')
                     }}>
                       <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">+ Add Chair</span>
                    </div>
                 )
              )}
           </div>
           </div>
        </main>
        
        <DragOverlay adjustScale={true} dropAnimation={null}>
          {activeProduct ? (
            <div className="w-24 h-24 bg-white/80 rounded-2xl shadow-2xl flex items-center justify-center p-2 border-2 border-black/10 backdrop-blur-sm pointer-events-none ring-4 ring-black/5">
              <img src={activeProduct.images[0]} alt={activeProduct.name} className="w-full h-full object-contain mix-blend-multiply" />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
