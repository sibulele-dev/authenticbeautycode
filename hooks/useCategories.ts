import { useState, useEffect } from "react";
import { categoryService } from "@/lib/category.service";

export function useCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        const response = await categoryService.getCategories();
        // Assuming the response.data contains the array of categories
        setCategories(response.data || response); 
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return { categories, loading, error };
}
