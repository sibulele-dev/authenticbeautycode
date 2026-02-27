export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[]; // Changed from 'image: string;'
  description?: string;
  shades?: string[];
  category?: {
    id: number;
    name: string;
    slug: string;
  };
}
