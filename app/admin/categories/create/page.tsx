"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { categoryService } from "@/lib/category.service";
import { Spinner } from "@/components/ui/spinner";

interface CategoryFormProps {
  initialData?: { id: string; name: string; slug: string }; // For editing existing category
}

export default function CreateCategoryPage({ initialData }: CategoryFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const categoryData = { name, slug };

    try {
      if (initialData) {
        await categoryService.updateCategory(initialData.id, categoryData);
        toast.success("Category updated successfully!");
      } else {
        await categoryService.createCategory(categoryData);
        toast.success("Category created successfully!");
      }
      router.push("/admin/categories");
      router.refresh();
    } catch (error) {
      console.error("Failed to save category:", error);
      toast.error("Failed to save category. Please check your inputs.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">{initialData ? "Edit Category" : "Create New Category"}</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Category Name
          </label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Lipsticks"
          />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">
            Slug
          </label>
          <Input
            id="slug"
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            placeholder="lipsticks"
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Spinner /> : (initialData ? "Update Category" : "Create Category")}
        </Button>
      </form>
    </div>
  );
}
