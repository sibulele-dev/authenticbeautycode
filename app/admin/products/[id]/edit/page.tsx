"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { productService } from "@/lib/product.service";
import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/context/AuthContext";
import { Product } from "@/types/Product"; // Assuming you have a Product type defined
import { useCategories } from "@/hooks/useCategories"; // Assuming this hook exists or will be created
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { token } = useAuthStore();
  const productId = params.id;
  const { categories, loading: categoriesLoading } = useCategories();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>(undefined);
  const [shades, setShades] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (productId && token) {
      const fetchProduct = async () => {
        try {
          const product: Product = await productService.getProductById(productId);
          setName(product.name);
          setDescription(product.description || "");
          setPrice(product.price.toString());
          setImagePreviews(product.images || []); // Set existing images
          setSelectedCategoryId(product.category?.id?.toString()); // Set selected category ID
          setShades(product.shades?.join(", ") || "");
        } catch (error) {
          console.error("Failed to fetch product:", error);
          toast.error("Failed to load product details.");
          router.push("/admin/products"); // Redirect if product not found or error
        } finally {
          setIsLoading(false);
        }
      };
      fetchProduct();
    }
  }, [productId, token, router]);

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
    setIsSaving(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price.toString());
    
    if (selectedCategoryId) {
      formData.append("category_id", selectedCategoryId);
    } else {
      toast.error("Please select a category.");
      setIsSaving(false);
      return;
    }

    formData.append("shades", JSON.stringify(shades.split(",").map((s) => s.trim()).filter(Boolean)));
    
    imageFiles.forEach((file) => {
      formData.append("images[]", file);
    });

    // Send existing images' URLs so backend knows which to keep
    imagePreviews.filter(url => !url.startsWith('blob:')).forEach(url => {
        formData.append("existing_images[]", url);
    });
    
    // if no image previews exist at all and initialData had images, signal to clear
    if (imagePreviews.length === 0 && initialData?.images?.length > 0) { // Check if there were initial images and now none
        formData.append("clear_images", "true");
    }

    try {
      formData.append("_method", "PUT"); // Laravel uses POST for PUT/PATCH with FormData for _method spoofing
      await productService.updateProduct(productId, formData);
      toast.success("Product updated successfully!");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      console.error("Failed to save product:", error);
      toast.error("Failed to save product. Please check your inputs.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || categoriesLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Edit Product</h1>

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

        <Button type="submit" disabled={isSaving} className="w-full">
          {isSaving ? <Spinner /> : "Update Product"}
        </Button>
      </form>
    </div>
  );
}