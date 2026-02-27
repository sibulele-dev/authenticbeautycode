import { Suspense } from "react";
import { productService } from "@/lib/product.service";
import { categoryService, Category } from "@/lib/category.service";
import { Product } from "@/types/Product";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import ProductsGrid from "./products-grid";
import CategoryFilter from "./category-filter";

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    category?: string;
    search?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const page = parseInt(resolvedSearchParams.page || "1");
  const limit = parseInt(resolvedSearchParams.limit || "12");
  const categorySlug = resolvedSearchParams.category;
  const searchQuery = resolvedSearchParams.search;

  let products: Product[] = [];
  let meta: { last_page?: number } | null = null;
  let categories: Category[] = [];

  try {
    const productsResponse = await productService.getProducts({
      page,
      limit,
      category: categorySlug,
      search: searchQuery,
    });
    products = productsResponse.data || [];
    meta = productsResponse.meta;
  } catch (error) {
    console.error("Error fetching products:", error);
    products = [];
  }

  try {
    categories = await categoryService.getCategories();
  } catch (error) {
    console.error("Error fetching categories:", error);
    categories = [];
  }

  const totalPages = meta?.last_page || 1;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">All Products</h1>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {/* Category Filter */}
        <div className="md:w-1/4">
          <CategoryFilter categories={categories} currentCategory={categorySlug} />
        </div>

        {/* Products Grid and Search */}
        <div className="md:w-3/4">
          <div className="mb-6">
            <form action="/products" method="GET" className="relative">
              <Input
                type="text"
                name="search"
                defaultValue={searchQuery || ""}
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 w-full"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </form>
          </div>

          <Suspense fallback={<div>Loading products...</div>}>
            <ProductsGrid products={products} />
          </Suspense>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-4 mt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  variant={p === page ? "default" : "outline"}
                  asChild
                >
                  <Link
                    href={`/products?${new URLSearchParams({
                      ...resolvedSearchParams,
                      page: p.toString(),
                    } as any).toString()}`}
                  >
                    {p}
                  </Link>
                </Button>
              ))}
            </div>
          )}


          {products.length === 0 && (searchQuery || categorySlug) && (
            <p className="text-center text-muted-foreground text-lg mt-16">
              No products found matching your criteria.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
