"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/context/AuthContext";
import { Toaster } from "sonner"; // Assuming you have a Toaster component from sonner

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth(); // Check authentication status on mount
  }, [checkAuth]);

  return (
    <>
      {children}
      <Toaster richColors />
    </>
  );
}
