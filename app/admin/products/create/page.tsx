"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { productService } from "@/lib/product.service";
import { Spinner } from "@/components/ui/spinner";
import { useCategories } from "@/hooks/useCategories"; 
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProductFormProps {
  initialData?: any; // For editing existing product
}

export default function CreateProductPage({ initialData }: ProductFormProps) {
  const router = useRouter();
  const { categories, loading: categoriesLoading } = useCategories();

  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>(initialData?.images || []);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>(
    initialData?.category?.id?.toString() // Use category_id from initialData
  );
  const [shades, setShades] = useState(initialData?.shades?.join(", ") || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImageFiles((prev) => [...prev, ...filesArray]);

      const newPreviews = filesArray.map(file => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveImage = (indexToRemove: number, isExisting: boolean) => {
    if (isExisting) {
      setImagePreviews((prev) => prev.filter((_, index) => index !== indexToRemove));
    } else {
      const existingImageCount = imagePreviews.filter(url => !url.startsWith('blob:')).length;
      const fileIndexToRemove = indexToRemove - existingImageCount;
      
      setImageFiles((prev) => prev.filter((_, index) => index !== fileIndexToRemove));
      setImagePreviews((prev) => prev.filter((_, index) => index !== indexToRemove));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price.toString());
    
    if (selectedCategoryId) {
      formData.append("category_id", selectedCategoryId);
    } else {
      toast.error("Please select a category.");
      setIsLoading(false);
      return;
    }

    formData.append("shades", JSON.stringify(shades.split(",").map((s) => s.trim()).filter(Boolean)));
    
    imageFiles.forEach((file) => {
      formData.append("images[]", file);
    });

    imagePreviews.filter(url => !url.startsWith('blob:')).forEach(url => {
        formData.append("existing_images[]", url);
    });
    
    if (imagePreviews.length === 0 && initialData?.images?.length > 0) {
        formData.append("clear_images", "true");
    }

    try {
      if (initialData) {
        formData.append("_method", "PUT");
        await productService.updateProduct(initialData.id, formData);
        toast.success("Product updated successfully!");
      } else {
        await productService.createProduct(formData);
        toast.success("Product created successfully!");
      }
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      console.error("Failed to save product:", error);
      toast.error("Failed to save product. Please check your inputs.");
    } finally {
      setIsLoading(false);
    }
  };

  if (categoriesLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">{initialData ? "Edit Product" : "Create New Product"}</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Product Name
          </label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Luxury Lipstick"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="A rich, long-lasting lipstick..."
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
            Price (R)
          </label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            placeholder="199.99"
          />
        </div>
        <div>
          <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-1">
            Product Images
          </label>
          <Input
            id="images"
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="mb-2"
          />
          <div className="flex flex-wrap gap-2">
            {imagePreviews.map((src, index) => (
              <div key={index} className="relative w-24 h-24">
                <img src={src} alt={`Product Preview ${index + 1}`} className="w-full h-full object-cover rounded-md shadow-sm" />
                <Button 
                  type="button" 
                  variant="destructive" 
                  size="icon" 
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full" 
                  onClick={() => handleRemoveImage(index, !src.startsWith('blob:'))}
                >
                  X
                </Button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <Select onValueChange={setSelectedCategoryId} value={selectedCategoryId}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat: any) => (
                <SelectItem key={cat.id} value={cat.id.toString()}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="shades" className="block text-sm font-medium text-gray-700 mb-1">
            Shades (comma separated)
          </label>
          <Input
            id="shades"
            type="text"
            value={shades}
            onChange={(e) => setShades(e.target.value)}
            placeholder="Red, Pink, Nude"
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Spinner /> : (initialData ? "Update Product" : "Create Product")}
        </Button>
      </form>
    </div>
  );
}