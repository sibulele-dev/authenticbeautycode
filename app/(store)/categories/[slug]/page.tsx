import { Suspense } from "react";
import { productService } from "@/lib/product.service";
import { categoryService } from "@/lib/category.service";
import ProductsGrid from "../../products/products-grid";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { page: pageStr } = await searchParams;
  const page = parseInt(pageStr || "1");

  const categories = await categoryService.getCategories();
  const currentCategory = categories.find((c: any) => c.slug === slug);

  if (!currentCategory) {
    notFound();
  }

  const productsResponse = await productService.getProducts({
    page,
    category: slug,
  });
  const products = productsResponse.data || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">{currentCategory.name}</h1>
      <Suspense fallback={<div>Loading products...</div>}>
        <ProductsGrid products={products} />
      </Suspense>
    </div>
  );
}
