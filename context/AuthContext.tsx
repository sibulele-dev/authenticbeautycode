"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { setAuthToken, removeAuthToken } from "@/lib/auth.service"; // Re-import these functions

interface AuthState {
  token: string | null;
  user: any | null; // Define a proper User type later
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      logout: () => {
        set({ token: null, user: null, isAuthenticated: false });
        removeAuthToken(); // Remove token from auth.service (e.g., localStorage)
        toast.info("Logged out.");
      },

      checkAuth: () => {
        // This function can be called on app load to check for existing tokens
        const token = getAuthToken();
        if (token) {
          // You might want to validate the token with your backend or decode it client-side
          // For now, we just assume if a token exists, the user is authenticated.
          // In a real app, you'd fetch user details to populate `user` state.
          set({ token, isAuthenticated: true });
        }
      },
    }),
    {
      name: "auth-storage", // unique name
      storage: createJSONStorage(() => localStorage),
      // Only persist the token and basic user info if needed,
      // but typically you'd re-fetch user info after token validation.
      partialize: (state) => ({ token: state.token, user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
