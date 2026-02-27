// lib/order.service.ts
import axiosInstance from "./axios";
import { CartItem } from "@/types/Cart";

interface OrderPayload {
  items: Array<{
    product_id: string;
    shade?: string;
    quantity: number;
    price: number;
  }>;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  // Add any other necessary fields like shipping address, billing address, etc.
}

interface OrderResponse {
  message: string;
  redirect_url: string; // URL for PayFast or other payment gateway
  order_id: string;
}

export const orderService = {
  async createOrder(orderData: OrderPayload): Promise<OrderResponse> {
    try {
      const response = await axiosInstance.post<OrderResponse>("checkout", {
        customer_name: orderData.customer_name,
        customer_email: orderData.customer_email,
        delivery_address: orderData.customer_address,
        // The backend fetches items from session, but we can pass them if needed
        // For guest checkout, the controller we saw uses session('cart')
      });
      return response.data;
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    }
  },

  // Admin specific order services would go here
  async getOrders(params?: any): Promise<any> { // Define a proper Order type later
    try {
      const response = await axiosInstance.get("admin/orders", { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching orders:", error);
      throw error;
    }
  },

  async getOrderById(id: string): Promise<any> { // Define a proper Order type later
    try {
      const response = await axiosInstance.get(`admin/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching order with id ${id}:`, error);
      throw error;
    }
  },

  async updateOrderStatus(id: string, status: string): Promise<any> { // Define a proper Order type later
    try {
      const response = await axiosInstance.put(`admin/orders/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error(`Error updating order status for id ${id}:`, error);
      throw error;
    }
  },
};
