// Schema for products/ content
// Edit this file to enforce stricter types — validation runs against it

export interface ProductsFrontmatter {
  brand: string;
  category: string;
  description: string;
  features: string[];
  images: string[];
  inStock: boolean;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  slug: string;
  specs: Record<string, unknown>;
}
