import { ReactNode } from "react";
import { useDraggable } from "@dnd-kit/core";
import { type Product } from "@/data/products";

interface DraggableCatalogItemProps {
  product: Product;
  children: ReactNode;
}

export function DraggableCatalogItem({ product, children }: DraggableCatalogItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `catalog-${product.id}`,
    data: {
      product,
    },
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 1000,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative ${isDragging ? "opacity-50" : "opacity-100"}`}
      {...listeners}
      {...attributes}
    >
      {children}
    </div>
  );
}
