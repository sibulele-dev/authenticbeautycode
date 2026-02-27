import { productService } from "@/lib/product.service";
import ProductCard from "@/components/store/ProductCard";
import { Product } from "@/types/Product";

interface RelatedProductsProps {
  currentProductId: string;
}

export default async function RelatedProducts({
  currentProductId,
}: RelatedProductsProps) {
  let relatedProducts: Product[] = [];
  try {
    // In a real application, you would fetch related products based on category, tags, etc.
    // For now, let's fetch some random products or a subset of all products excluding the current one.
    const { data } = await productService.getProducts({ limit: 4 }); // Fetch 4 products
    relatedProducts = data.filter((p) => p.id !== currentProductId).slice(0, 4); // Exclude current and take first 4
  } catch (error) {
    console.error("Failed to fetch related products:", error);
  }

  if (relatedProducts.length === 0) {
    return (
      <p className="text-center text-muted-foreground text-lg">
        No related products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {relatedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
