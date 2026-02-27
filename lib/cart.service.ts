import axiosInstance from "./axios";

export const cartService = {
  async getCart() {
    try {
      const response = await axiosInstance.get("cart");
      return response.data;
    } catch (error) {
      console.error("Error fetching cart:", error);
      throw error;
    }
  },

  async addToCart(productId: string, quantity: number = 1) {
    try {
      const response = await axiosInstance.post("cart/add", {
        product_id: productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  },

  async updateQuantity(productId: string, quantity: number) {
    try {
      const response = await axiosInstance.put(`cart/update/${productId}`, {
        quantity,
      });
      return response.data;
    } catch (error) {
      console.error("Error updating cart quantity:", error);
      throw error;
    }
  },

  async removeFromCart(productId: string) {
    try {
      const response = await axiosInstance.delete(`cart/remove/${productId}`);
      return response.data;
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  },

  async clearCart() {
    try {
      const response = await axiosInstance.post("cart/clear");
      return response.data;
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  },
};
