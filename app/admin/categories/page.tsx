"use client";

import CategoryTable from "@/components/admin/CategoryTable";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { Spinner } from "@/components/ui/spinner";

export default function AdminCategoriesPage() {
  const { categories, loading, error } = useCategories();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        <p>Error loading categories: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Link href="/admin/categories/create">
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        </Link>
      </div>
      <CategoryTable categories={categories} />
    </div>
  );
}
