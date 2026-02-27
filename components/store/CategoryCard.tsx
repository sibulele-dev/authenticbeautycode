import Link from "next/link";
import { Folder } from "lucide-react";

interface CategoryCardProps {
  category: {
    id: number;
    name: string;
    slug: string;
    icon?: string;
  };
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow flex flex-col items-center text-center group"
    >
      <div className="p-4 bg-gray-50 rounded-full group-hover:bg-primary/10 transition-colors mb-4">
        <Folder className="h-8 w-8 text-gray-600 group-hover:text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
    </Link>
  );
}
