// lib/product.service.ts
import axiosInstance from "./axios";
import { Product } from "@/types/Product"; // Assuming you have a Product type defined

export const productService = {
  async getFeaturedProducts(): Promise<Product[]> {
    try {
      const response = await axiosInstance.get<Product[]>("products/featured"); // Adjust API endpoint as needed
      return response.data;
    } catch (error) {
      console.error("Error fetching featured products:", error);
      throw error;
    }
  },

    async getPublicProducts(params?: any): Promise<{ data: Product[]; meta: any }> {
      try {
        const response = await axiosInstance.get<{ data: Product[]; meta: any }>("products", { params }); // Adjust API endpoint
        return response.data;
      } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
      }
    },
    
    async getProducts(params?: any): Promise<{ data: Product[]; meta: any }> {
      try {
        const response = await axiosInstance.get<{ data: Product[]; meta: any }>("admin/products", { params }); // Adjust API endpoint
        return response.data;
      } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
      }
    },

  async getProductBySlug(slug: string): Promise<Product> {
    try {
      const response = await axiosInstance.get<Product>(`products/${slug}`); // Adjust API endpoint
      return response.data;
    } catch (error) {
      console.error(`Error fetching product with slug ${slug}:`, error);
      throw error;
    }
  },

  async getProductById(id: string): Promise<Product> {
    try {
      const response = await axiosInstance.get<Product>(`admin/products/${id}`); // Assuming admin endpoint for ID-based retrieval
      return response.data;
    } catch (error)
    {
      console.error(`Error fetching product with id ${id}:`, error);
      throw error;
    }
  },

  // Admin specific product services would go here
  async createProduct(productData: FormData): Promise<Product> {
    try {
      // Axios automatically sets Content-Type to multipart/form-data when FormData is passed
      const response = await axiosInstance.post<Product>("admin/products", productData);
      return response.data;
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },

  async updateProduct(id: string, productData: FormData): Promise<Product> {
    try {
      // Axios automatically sets Content-Type to multipart/form-data when FormData is passed
      const response = await axiosInstance.post<Product>(`admin/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product with id ${id}:`, error);
      throw error;
    }
  },

  async deleteProduct(id: string): Promise<void> {
    try {
      await axiosInstance.delete(`admin/products/${id}`);
    } catch (error) {
      console.error(`Error deleting product with id ${id}:`, error);
      throw error;
    }
  },
};
