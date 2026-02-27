// lib/category.service.ts
import axiosInstance from "./axios";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    try {
      const response = await axiosInstance.get<Category[]>("categories"); // Adjust API endpoint as needed
      return response.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  async getCategoryBySlug(slug: string): Promise<Category> {
    try {
      const response = await axiosInstance.get<Category>(`categories/${slug}`); // Adjust API endpoint
      return response.data;
    } catch (error) {
      console.error(`Error fetching category with slug ${slug}:`, error);
      throw error;
    }
  },

  async getCategoryById(id: string): Promise<Category> {
    try {
      const response = await axiosInstance.get<Category>(`admin/categories/${id}`); // Assuming admin endpoint for ID-based retrieval
      return response.data;
    } catch (error) {
      console.error(`Error fetching category with id ${id}:`, error);
      throw error;
    }
  },

  // Admin specific category services would go here
  async createCategory(categoryData: any): Promise<Category> {
    try {
      const response = await axiosInstance.post<Category>("admin/categories", categoryData);
      return response.data;
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  },

  async updateCategory(id: string, categoryData: any): Promise<Category> {
    try {
      const response = await axiosInstance.put<Category>(`admin/categories/${id}`, categoryData);
      return response.data;
    } catch (error) {
      console.error(`Error updating category with id ${id}:`, error);
      throw error;
    }
  },

  async deleteCategory(id: string): Promise<void> {
    try {
      await axiosInstance.delete(`admin/categories/${id}`);
    } catch (error) {
      console.error(`Error deleting category with id ${id}:`, error);
      throw error;
    }
  },
};
