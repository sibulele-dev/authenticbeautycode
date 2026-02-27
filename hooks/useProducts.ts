import { useState, useEffect } from "react";
import { productService } from "@/lib/product.service";
import { Product } from "@/types/Product";

export function useProducts(filters: any = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await productService.getProducts(filters);
        setProducts(response.data); // The API response is an object with a 'data' property containing the array
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [JSON.stringify(filters)]);

  return { products, loading, error };
}
