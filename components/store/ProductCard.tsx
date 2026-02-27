"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/types/Product";
import { useCart } from "@/hooks/useCart";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart() as any;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem?.({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      shade: product.shades?.[0],
    });
  };

  return (
    <Link
      href={`/products/${product.slug || product.id}`}
      className="group block"
    >
      <div className="relative overflow-hidden bg-card aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-primary text-primary-foreground p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hover:bg-primary/90"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="font-heading text-lg font-medium text-foreground">{product.name}</h3>
        <p className="font-body text-sm text-muted-foreground">{product.category}</p>
        <p className="font-body text-sm font-semibold text-foreground">R{product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
