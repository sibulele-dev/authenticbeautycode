"use client";

import { useAuthStore } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  if (!user) {
    if (typeof window !== "undefined") {
      router.push("/login");
    }
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Your Account</h1>
      <div className="bg-white p-8 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-500">Name</label>
          <p className="text-lg font-semibold">{user.name}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500">Email</label>
          <p className="text-lg font-semibold">{user.email}</p>
        </div>
        <div className="pt-6">
          <Button onClick={logout} variant="destructive" className="w-full">
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
