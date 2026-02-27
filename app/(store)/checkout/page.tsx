"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { orderService } from "@/lib/order.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import CartItemCard from "@/components/store/CartItem"; // Reusing CartItemCard
import { CartItem } from "@/types/Cart";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState(""); // Simplified for now
  const [isLoading, setIsLoading] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Please add items to your cart before checking out.
        </p>
        <Button onClick={() => router.push("/products")}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!customerName || !customerEmail || !customerAddress) {
      toast.error("Please fill in all customer details.");
      setIsLoading(false);
      return;
    }

    try {
      const orderItems = items.map((item: CartItem) => ({
        product_id: item.id,
        shade: item.shade,
        quantity: item.quantity,
        price: item.price,
      }));

      const orderData = {
        items: orderItems,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_address: customerAddress,
        // Add more fields as per your backend requirements
      };

      const response = await orderService.createOrder(orderData);
      toast.success("Order placed successfully! Redirecting to payment...");

      // Assuming backend returns a redirect_url for PayFast
      if (response.redirect_url) {
        window.location.href = response.redirect_url; // Redirect to payment gateway
      } else {
        // Handle cases where redirect_url might not be present, e.g., for COD
        console.warn("No redirect URL provided, handling as successful order.");
        clearCart();
        router.push("/success"); // Or a generic success page
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Customer Details Form */}
        <div className="lg:col-span-2 bg-card p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <Input
                id="name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Shipping Address
              </label>
              <Input
                id="address"
                type="text"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                required
                placeholder="123 Main St, City, Postal Code"
              />
            </div>

            <Button type="submit" className="w-full py-3 text-lg" disabled={isLoading}>
              {isLoading ? <Spinner size="small" /> : "Place Order & Pay"}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-card p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold mb-4">Your Order</h2>
          <div className="space-y-3 border-b pb-4">
            {items.map((item) => (
              <div key={`${item.id}-${item.shade || ""}`} className="flex justify-between items-center text-sm">
                <span>{item.name} {item.shade ? `(${item.shade})` : ""} x {item.quantity}</span>
                <span>R{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-lg font-bold mt-4">
            <span>Order Total:</span>
            <span>R{totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
