// lib/user.service.ts
import axiosInstance from "./axios";

interface User {
  id: string;
  name: string;
  email: string;
  is_admin: boolean;
  // Add other user fields as necessary
}

export const userService = {
  async getUsers(params?: any): Promise<{ data: User[]; meta: any }> {
    try {
      const response = await axiosInstance.get<{ data: User[]; meta: any }>("/admin/users", { params }); // Adjust API endpoint
      return response.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  async getUserById(id: string): Promise<User> {
    try {
      const response = await axiosInstance.get<User>(`/admin/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  },

  async updateUser(id: string, userData: any): Promise<User> {
    try {
      const response = await axiosInstance.put<User>(`/admin/users/${id}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Error updating user with id ${id}:`, error);
      throw error;
    }
  },

  async deleteUser(id: string): Promise<void> {
    try {
      await axiosInstance.delete(`/admin/users/${id}`);
    } catch (error) {
      console.error(`Error deleting user with id ${id}:`, error);
      throw error;
    }
  },

  async getDashboardStats(): Promise<{
    totalOrders: number;
    totalRevenue: number;
    totalProducts: number;
    totalUsers: number;
  }> {
    try {
      // Assuming your backend has an endpoint for admin dashboard statistics
      const response = await axiosInstance.get("/admin/dashboard/stats");
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      throw error;
    }
  },
};
