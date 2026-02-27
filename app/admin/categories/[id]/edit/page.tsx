import { categoryService } from "@/lib/category.service";
import { notFound } from "next/navigation";
import CreateCategoryPage from "@/app/(admin)/categories/create/page"; // Reusing the creation form

interface EditCategoryPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
  const { id: categoryId } = await params;
  const category = await categoryService.getCategoryById(categoryId);

  if (!category) {
    notFound();
  }

  return <CreateCategoryPage initialData={category} />;
}
