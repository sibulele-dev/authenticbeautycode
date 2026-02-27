import axios from "axios";
import { categoryService } from "./lib/category.service";

async function addGlossCategory() {
  // Directly set the base URL for the axios instance used in categoryService
  // This bypasses the NEXT_PUBLIC_API_BASE_URL environment variable as this script is not a Next.js environment.
  // Assuming axiosInstance is configured to use process.env.NEXT_PUBLIC_API_BASE_URL
  // For a standalone script, we need to ensure axios is configured correctly.
  // For this temporary script, I'll directly set the baseURL on a new axios instance.
  // However, the existing `categoryService` imports `axiosInstance` which is already configured.
  // Let's modify the environment variable process.env.NEXT_PUBLIC_API_BASE_URL before importing categoryService
  process.env.NEXT_PUBLIC_API_BASE_URL = "http://127.0.0.1:8000/api";

  try {
    const newCategory = await categoryService.createCategory({
      name: "Gloss",
      slug: "gloss", // Slugs are typically lowercase and hyphen-separated
    });
    console.log("Category 'Gloss' added successfully:", newCategory);
  } catch (error) {
    if (axios.isAxiosError(error)) {
        console.error("Failed to add category 'Gloss'. Axios error:", error.message);
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }
    } else {
        console.error("Failed to add category 'Gloss':", error);
    }
  }
}

addGlossCategory();
