"use client";

import Image from "next/image";
import Link from "next/link";
import { CartItem } from "@/types/Cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeItem } = useCart();

  const handleUpdateQuantity = (newQuantity: number) => {
    updateQuantity(item.id, item.shade, newQuantity);
  };

  const handleRemoveItem = () => {
    removeItem(item.id, item.shade);
  };

  return (
    <div className="flex items-center gap-4 border-b py-4">
      <Link href={`/products/${item.slug || item.id}`} className="flex-shrink-0">
        <Image
          src={item.image || "/placeholder.jpg"}
          alt={item.name}
          width={80}
          height={80}
          className="rounded-md object-cover"
        />
      </Link>
      <div className="flex-grow">
        <Link href={`/products/${item.slug || item.id}`}>
          <h3 className="font-semibold text-lg hover:text-primary">{item.name}</h3>
        </Link>
        {item.shade && <p className="text-sm text-muted-foreground">Shade: {item.shade}</p>}
        <p className="text-md font-medium text-foreground">R{(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleUpdateQuantity(item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => handleUpdateQuantity(parseInt(e.target.value))}
          className="w-16 text-center"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleUpdateQuantity(item.quantity + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Button variant="destructive" size="icon" onClick={handleRemoveItem}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
