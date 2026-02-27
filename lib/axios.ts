import axios from 'axios';
import { toast } from 'sonner';
import { getAuthToken } from './auth.service'; // Assuming an auth service to get the token

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api').replace(/\/$/, '') + '/';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAuthToken(); // Function to retrieve JWT token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for global error handling (e.g., 401, 403)
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized globally
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Use the auth store to log out the user
      // Importing useAuthStore directly might cause a circular dependency if AuthStore uses axiosInstance.
      // A better pattern is to dispatch an event or use a global mechanism, but for simplicity here,
      // we'll get the state directly.
      const { logout } = (await import('../context/AuthContext')).useAuthStore.getState();
      logout();
      toast.error('Session expired. Please log in again.');
      // Redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error('Forbidden (403):', error.response.data);
      // Example: redirect to a forbidden page or show a message
      // window.location.href = '/403';
    }

    // Generic error handling
    console.error('API Error details:', {
      url: originalRequest?.url,
      baseURL: originalRequest?.baseURL,
      method: originalRequest?.method,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      stack: error.stack
    });
    
    // Log the full error object if it's still appearing empty in the structured log
    if (!error.response && !error.request) {
      console.error('Network or Unknown Error:', error);
    } else if (!error.response) {
      console.error('No response received:', error.request);
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;
