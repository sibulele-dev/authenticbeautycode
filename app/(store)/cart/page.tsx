"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import CartItemCard from "@/components/store/CartItem";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export default function CartPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (totalItems === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button asChild>
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Your Cart ({totalItems} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItemCard key={`${item.id}-${item.shade || ""}`} item={item} />
          ))}
          <div className="flex justify-end pt-4 border-t mt-4">
            <Button variant="outline" onClick={clearCart}>
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-card p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 border-b pb-4">
            <div className="flex justify-between text-lg">
              <span>Subtotal ({totalItems} items):</span>
              <span>R{totalPrice.toFixed(2)}</span>
            </div>
            {/* Add shipping, tax, discounts here if applicable */}
            <div className="flex justify-between text-lg text-muted-foreground">
              <span>Shipping:</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold mt-4">
            <span>Total:</span>
            <span>R{totalPrice.toFixed(2)}</span>
          </div>
          <Button asChild className="w-full mt-6 py-3 text-lg">
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
