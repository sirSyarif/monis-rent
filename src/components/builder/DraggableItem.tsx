import { ReactNode, useState } from "react";
import { useDraggable } from "@dnd-kit/core";

import { CanvasItem, useWorkspaceStore } from "@/store/workspace-store";

interface DraggableItemProps {
  item: CanvasItem;
  children: ReactNode;
  className?: string;
  defaultZIndex?: number;
}

export function DraggableItem({ item, children, className = "", defaultZIndex = 30 }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.product.id.toString(),
  });
  
  const setItemScale = useWorkspaceStore(state => state.setItemScale);
  const [isResizing, setIsResizing] = useState(false);

  const savedX = item.position?.x || 0;
  const savedY = item.position?.y || 0;
  const scale = item.scale ?? 1;
  
  // Combine stored position with active dragging delta
  const currentX = savedX + (transform ? transform.x : 0);
  const currentY = savedY + (transform ? transform.y : 0);

  // Only apply transform/zIndex when needed to avoid creating stacking context that traps mix-blend-multiply
  const hasMovement = currentX !== 0 || currentY !== 0 || isDragging || scale !== 1;

  const handleResizeStart = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const startScale = scale;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      // For a bottom-right handle, dragging down/right (outward) increases scale
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY; 
      
      // Average the outward drag distance (pulling right or down both increase scale)
      const delta = (deltaX + deltaY) / 2;
      const newScale = Math.max(0.3, Math.min(5, startScale + (delta / 100)));
      setItemScale(item.product.id, newScale);
    };

    const handlePointerUp = () => {
      setIsResizing(false);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...(hasMovement ? { transform: `translate3d(${currentX}px, ${currentY}px, 0) scale(${scale})` } : { transform: `scale(${scale})` }),
        ...(isDragging || isResizing ? { zIndex: 100 } : {}),
        cursor: isDragging ? "grabbing" : "grab",
        ...(isDragging ? { willChange: "transform, z-index" } : {}),
        mixBlendMode: "multiply" as const,
      }}
      className={`touch-none relative group ${isDragging || isResizing ? "drop-shadow-2xl" : ""} ${className}`}
      {...listeners}
      {...attributes}
    >
      {children}
      
      {/* Resize Handle - positioned bottom right, appears on hover */}
      <button
        onPointerDown={handleResizeStart}
        className={`absolute -bottom-2 -right-2 w-5 h-5 bg-black/60 backdrop-blur text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-ns-resize z-[999] ${isResizing ? 'opacity-100 bg-black scale-125' : ''}`}
        style={{ transform: `scale(${1 / scale})` }}
        title="Drag up/down to resize"
      >
        <div className="w-2.5 h-[2px] bg-white rounded-full relative">
           <div className="absolute top-[-3px] left-0 right-0 h-[2px] bg-white rounded-full"></div>
           <div className="absolute bottom-[-3px] left-0 right-0 h-[2px] bg-white rounded-full"></div>
        </div>
      </button>
    </div>
  );
}
