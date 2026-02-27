"use client";

import { useState } from "react";
import { Product } from "@/types/Product";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner"; // Assuming you have a Spinner component

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [selectedShade, setSelectedShade] = useState<string | undefined>(
    product.shades && product.shades.length > 0 ? product.shades[0] : undefined
  );
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await addItem({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        shade: selectedShade,
      });
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      toast.error("Failed to add item to cart.");
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-4">
      {product.shades && product.shades.length > 0 && (
        <div>
          <span className="font-semibold block mb-2">Select Shade:</span>
          <div className="flex flex-wrap gap-2">
            {product.shades.map((shade) => (
              <Button
                key={shade}
                variant={selectedShade === shade ? "default" : "outline"}
                onClick={() => setSelectedShade(shade)}
                className="px-4 py-2"
              >
                {shade}
              </Button>
            ))}
          </div>
        </div>
      )}
      <Button
        onClick={handleAddToCart}
        className="w-full py-6 text-lg"
        disabled={isAdding}
      >
        {isAdding ? <Spinner size="small" /> : "Add to Cart"}
      </Button>
    </div>
  );
}
