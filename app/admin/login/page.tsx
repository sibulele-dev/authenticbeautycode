"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { setAuthToken } from "@/lib/auth.service";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, user, login: updateStore } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // If already logged in as admin, go to dashboard
    if (isAuthenticated && user?.roles?.some((r: any) => r.name === 'admin')) {
      router.push("/admin/dashboard");
    }
  }, [isAuthenticated, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post("admin/auth/login", { email, password });
      const { access_token, user: userData } = response.data;
      
      // Update our global auth state
      // Note: We're calling the store's set method implicitly by updating through its actions or manually
      // Since we already have the store, let's use a manual set for the admin token
      setAuthToken(access_token);
      
      // We trigger a manual login update in the store to sync with this admin response
      // In a real app, you'd have a specific adminLogin action in the store
      useAuthStore.setState({ 
        token: access_token, 
        user: userData, 
        isAuthenticated: true, 
        isLoading: false 
      });

      toast.success("Admin login successful! Welcome to the control center.");
      router.push("/admin/dashboard");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Admin login failed.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-4">
            <span className="font-heading font-bold text-gold text-3xl">A</span>
          </div>
          <h2 className="text-center text-3xl font-heading font-bold text-foreground italic">Admin Control</h2>
          <p className="text-muted-foreground text-sm mt-2 uppercase tracking-widest">HiShine Collection</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground ml-1">
              Administrator Email
            </label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-secondary/50 border-border focus:border-gold h-12"
              placeholder="admin@cosakgroup.co.za"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground ml-1">
              Secure Password
            </label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-secondary/50 border-border focus:border-gold h-12"
              placeholder="••••••••"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-heading font-bold tracking-widest uppercase transition-all shadow-lg shadow-primary/20"
            disabled={loading}
          >
            {loading ? <Spinner size="small" /> : "Access Dashboard"}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground italic">
            Authorized Personnel Only
          </p>
        </div>
      </div>
    </div>
  );
}
