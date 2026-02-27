"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { setAuthToken } from "@/lib/auth.service";
import { useAuthStore } from "@/context/AuthContext";
import Link from "next/link";

export default function AdminRegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.password_confirmation) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post("admin/auth/register", formData);
      const { access_token, user: userData } = response.data;
      
      setAuthToken(access_token);
      
      useAuthStore.setState({ 
        token: access_token, 
        user: userData, 
        isAuthenticated: true, 
        isLoading: false 
      });

      toast.success("Admin registered successfully!");
      router.push("/admin/dashboard");
    } catch (err: any) {
      if (err.response?.status === 422) {
        const errors = err.response.data.errors;
        Object.values(errors).flat().forEach((msg: any) => toast.error(msg));
      } else {
        toast.error(err.response?.data?.message || "Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-4">
            <span className="font-heading font-bold text-gold text-3xl">A</span>
          </div>
          <h2 className="text-center text-3xl font-heading font-bold text-foreground italic">Admin Registration</h2>
          <p className="text-muted-foreground text-sm mt-2 uppercase tracking-widest">HiShine Collection</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground ml-1">
              Full Name
            </label>
            <Input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="bg-secondary/50 border-border focus:border-gold h-11"
              placeholder="Your Name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground ml-1">
              Administrator Email
            </label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="bg-secondary/50 border-border focus:border-gold h-11"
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
              value={formData.password}
              onChange={handleChange}
              className="bg-secondary/50 border-border focus:border-gold h-11"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password_confirmation" className="block text-xs font-heading font-bold uppercase tracking-wider text-muted-foreground ml-1">
              Confirm Password
            </label>
            <Input
              id="password_confirmation"
              type="password"
              required
              value={formData.password_confirmation}
              onChange={handleChange}
              className="bg-secondary/50 border-border focus:border-gold h-11"
              placeholder="••••••••"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-heading font-bold tracking-widest uppercase transition-all shadow-lg shadow-primary/20 mt-4"
            disabled={loading}
          >
            {loading ? <Spinner size="small" /> : "Register Administrator"}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/admin/login" className="text-gold hover:underline font-medium">
              Log in here
            </Link>
          </p>
          <p className="text-[10px] text-muted-foreground/50 mt-4 italic uppercase tracking-tighter">
            Access strictly restricted to authorized emails
          </p>
        </div>
      </div>
    </div>
  );
}
