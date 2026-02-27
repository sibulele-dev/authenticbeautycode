import { Suspense } from "react";
import { productService } from "@/lib/product.service";
import ProductsGrid from "../products/products-grid";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageStr } = await searchParams;
  const page = parseInt(pageStr || "1");

  const productsResponse = await productService.getProducts({
    page,
    search: q,
  });
  const products = productsResponse.data || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">
        {q ? `Search results for "${q}"` : "Search Products"}
      </h1>
      <Suspense fallback={<div>Searching...</div>}>
        <ProductsGrid products={products} />
      </Suspense>
      {products.length === 0 && q && (
        <p className="text-center text-muted-foreground mt-8">No products found for "{q}"</p>
      )}
    </div>
  );
}
