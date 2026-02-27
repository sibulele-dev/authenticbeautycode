import axiosInstance from "./axios";

export interface DashboardMetrics {
  total_revenue: number;
  revenue_today: number;
  revenue_7_days: number;
  revenue_30_days: number;
  total_orders: number;
  orders_today: number;
  aov: number;
  conversion_rate: number;
  low_stock_count: number;
  total_products: number;
  total_customers: number;
}

export interface DashboardData {
  metrics: DashboardMetrics;
  recent_orders: any[]; // Replace with Order type when available
}

export const dashboardService = {
  async getDashboardStats(): Promise<DashboardData> {
    try {
      const response = await axiosInstance.get<DashboardData>("admin/dashboard-stats");
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      throw error;
    }
  },
};
