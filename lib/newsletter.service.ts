import axiosInstance from "./axios";

export const newsletterService = {
  subscribe: async (email: string) => {
    try {
      const response = await axiosInstance.post('/newsletter/subscribe', { email });
      return response.data;
    } catch (error: any) {
      // Re-throw the error data if it exists, otherwise the whole error
      throw error.response?.data || error;
    }
  },
};
