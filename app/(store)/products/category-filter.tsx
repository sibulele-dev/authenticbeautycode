"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: { id: string; name: string; slug: string }[];
  currentCategory?: string;
}

export default function CategoryFilter({
  categories,
  currentCategory,
}: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    return params.toString();
  };

  const removeQueryString = (name: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(name);
    return params.toString();
  };

  return (
    <div className="bg-card p-6 rounded-lg shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Categories</h3>
      <div className="space-y-2">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start",
            !currentCategory && "bg-accent text-accent-foreground"
          )}
          asChild
        >
          <Link href={pathname + "?" + removeQueryString("category")}>
            All Products
          </Link>
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant="ghost"
            className={cn(
              "w-full justify-start",
              currentCategory === category.slug && "bg-accent text-accent-foreground"
            )}
            asChild
          >
            <Link
              href={
                pathname + "?" + createQueryString("category", category.slug)
              }
            >
              {category.name}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
