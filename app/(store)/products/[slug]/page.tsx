import { notFound } from "next/navigation";
import Image from "next/image";
import { productService } from "@/lib/product.service";
import { Product } from "@/types/Product";
import { Metadata } from "next";
import AddToCartButton from "./add-to-cart-button";
import ProductImageGallery from "./product-image-gallery";
import RelatedProducts from "./related-products";

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  let product: Product | null = null;

  try {
    product = await productService.getProductBySlug(resolvedParams.slug);
  } catch (error) {
    console.error("Error fetching metadata for product:", error);
  }

  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: product.image ? [product.image] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const resolvedParams = await params;
  let product: Product | null = null;

  try {
    product = await productService.getProductBySlug(resolvedParams.slug);
  } catch (error) {
    console.error("Error fetching product detail:", error);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          {/* Assuming you might have multiple images or a main image */}
          <ProductImageGallery images={[product.image]} /> {/* Placeholder for gallery */}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold font-heading">{product.name}</h1>
          {product.category && (
            <p className="text-lg text-muted-foreground">{product.category}</p>
          )}
          <p className="text-3xl font-semibold text-primary">
            R{product.price.toFixed(2)}
          </p>
          <p className="text-base text-foreground leading-relaxed">
            {product.description || "No description available."}
          </p>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            <span className="font-semibold">Availability:</span>
            {/* Placeholder for actual stock logic */}
            {true ? (
              <span className="text-green-600">In Stock</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>

          {/* Shade Selection (if applicable) */}
          {product.shades && product.shades.length > 0 && (
            <div>
              <span className="font-semibold block mb-2">Shade:</span>
              <div className="flex gap-2">
                {product.shades.map((shade) => (
                  <span
                    key={shade}
                    className="px-3 py-1 border rounded-md cursor-pointer hover:bg-gray-100"
                  >
                    {shade}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold font-heading mb-8">
          You might also like
        </h2>
        <RelatedProducts currentProductId={product.id} />
      </div>
    </div>
  );
}
