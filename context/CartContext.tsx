"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem } from "@/types/Cart";
import { toast } from "sonner";
import { cartService } from "@/lib/cart.service";

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => Promise<void>;
  removeItem: (id: string, shade?: string) => Promise<void>;
  updateQuantity: (id: string, shade: string | undefined, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  fetchCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      fetchCart: async () => {
        try {
          const data = await cartService.getCart();
          const items: CartItem[] = data.cart_items.map((ci: any) => ({
            id: ci.product.id.toString(),
            slug: ci.product.slug,
            name: ci.product.name,
            price: ci.product.price,
            image: ci.product.image,
            quantity: ci.quantity,
            shade: ci.shade,
          }));
          set({ items });
        } catch (error) {
          console.error("Failed to fetch cart from backend:", error);
        }
      },
      addItem: async (item) => {
        try {
          await cartService.addToCart(item.id, 1);
          set((state) => {
            const existing = state.items.find(
              (i) => i.id === item.id && (item.shade ? i.shade === item.shade : true)
            );
            if (existing) {
              return {
                items: state.items.map((i) =>
                  i.id === item.id && (item.shade ? i.shade === item.shade : true)
                    ? { ...i, quantity: i.quantity + 1 }
                    : i
                ),
              };
            }
            return { items: [...state.items, { ...item, quantity: 1 } as CartItem] };
          });
          toast.success(`Added ${item.name} to cart`);
        } catch (error: any) {
          toast.error(error.message || "Failed to add to cart");
        }
      },
      removeItem: async (id, shade) => {
        try {
          await cartService.removeFromCart(id);
          set((state) => {
            const newItems = state.items.filter(
              (i) => !(i.id === id && (shade ? i.shade === shade : true))
            );
            return { items: newItems };
          });
          toast.info("Item removed from cart");
        } catch (error) {
          toast.error("Failed to remove item");
        }
      },
      updateQuantity: async (id, shade, quantity) => {
        try {
          if (quantity <= 0) {
            await cartService.removeFromCart(id);
            set((state) => ({
              items: state.items.filter(
                (i) => !(i.id === id && (shade ? i.shade === shade : true))
              ),
            }));
            toast.info("Item removed from cart");
          } else {
            await cartService.updateQuantity(id, quantity);
            set((state) => ({
              items: state.items.map((i) =>
                i.id === id && (shade ? i.shade === shade : true)
                  ? { ...i, quantity }
                  : i
              ),
            }));
          }
        } catch (error) {
          toast.error("Failed to update quantity");
        }
      },
      clearCart: async () => {
        try {
          await cartService.clearCart();
          set({ items: [] });
          toast.info("Cart cleared");
        } catch (error) {
          toast.error("Failed to clear cart");
        }
      },
      get totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
      get totalPrice() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
