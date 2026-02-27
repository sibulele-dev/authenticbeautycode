// lib/auth.service.ts
// This file handles secure storage and retrieval of JWT tokens.

import Cookies from 'js-cookie';

const TOKEN_KEY = "jwt_token";

export function getAuthToken(): string | null {
  if (typeof window !== "undefined") {
    // Priority to cookie for middleware consistency, or localStorage for persistence
    return Cookies.get(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

export function setAuthToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
    // Set cookie with 7 days expiry, secure if in production
    Cookies.set(TOKEN_KEY, token, { 
      expires: 7, 
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });
  }
}

export function removeAuthToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    Cookies.remove(TOKEN_KEY, { path: '/' });
  }
}
