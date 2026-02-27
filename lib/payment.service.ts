// lib/payment.service.ts
import axiosInstance from "./axios";

interface Payment {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string; // e.g., completed, pending, failed
  method: string; // e.g., PayFast, Credit Card
  transaction_id: string;
  created_at: string;
}

export const paymentService = {
  async getPayments(params?: any): Promise<{ data: Payment[]; meta: any }> {
    try {
      // Assuming your backend has an endpoint for fetching payment records
      const response = await axiosInstance.get<{ data: Payment[]; meta: any }>("/admin/payments", { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching payments:", error);
      throw error;
    }
  },

  async getPaymentById(id: string): Promise<Payment> {
    try {
      // Assuming your backend has an endpoint for fetching a single payment record
      const response = await axiosInstance.get<Payment>(`/admin/payments/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching payment with id ${id}:`, error);
      throw error;
    }
  },

  // No create, update, delete for payments from admin typically, as they are records of transactions
  // Any status updates would usually come from webhooks or specific payment gateway APIs
};
