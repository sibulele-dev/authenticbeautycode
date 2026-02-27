// components/admin/ProductTable.tsx
"use client";

import { useState } from "react";
import { Product } from "@/types/Product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"; // Assuming these exist
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { productService } from "@/lib/product.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products: initialProducts = [] }: ProductTableProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const router = useRouter();

  const handleDelete = async (productId: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productService.deleteProduct(productId);
        setProducts(products.filter((p) => p.id !== productId));
        toast.success("Product deleted successfully!");
        router.refresh(); // Refresh the page to reflect changes
      } catch (error) {
        console.error("Failed to delete product:", error);
        toast.error("Failed to delete product.");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <Button asChild>
          <Link href="/admin/products/create">Add New Product</Link>
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.id}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {product.images?.length > 0 ? (
                    product.images.map((imageSrc, imgIndex) => (
                      <img key={imgIndex} src={imageSrc} alt={`Product ${product.name} Image ${imgIndex}`} className="w-10 h-10 object-cover rounded-sm" />
                    ))
                  ) : (
                    <span className="text-muted-foreground text-xs">No Image</span>
                  )}
                </div>
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>R{product.price.toFixed(2)}</TableCell>
              <TableCell>{product.category || "N/A"}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {products.length === 0 && (
        <p className="text-center text-muted-foreground mt-4">No products found.</p>
      )}
    </div>
  );
}
