export type ProductCategoryName =
  | 'Leafy & Cruciferous Greens'
  | 'Roots & Tubers'
  | 'Savory, Alliums & Umami Bases'
  | 'Tropical & Berry Fruit Powders'
  | 'Kannimar Spices';

export type ProductStatus = 'AVAILABLE' | 'BULK_ONLY' | 'SEASONAL';

export type CategoryTheme = 'green' | 'peach' | 'gold' | 'pink' | 'beige';

export interface Category {
  id: string;
  slug: string;
  name: ProductCategoryName;
  number: string;
  headline: string;
  description: string;
  theme: CategoryTheme;
  displayOrder: number;
  isActive: boolean;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  productCode?: string;
  name: string;
  categoryId: string;
  category: ProductCategoryName;
  botanicalName?: string;
  shortDescription: string;
  fullDescription: string;
  description?: string; // backwards compatibility
  unitPrice?: number;
  currency?: string;
  gstMode?: 'GST_INCLUDED' | 'GST_EXCLUDED';
  gstPercentage?: number;
  hsnCode?: string | null;
  benefits: string[];
  applications: string[];
  imageUrl: string;
  image?: string; // backwards compatibility
  images?: string[];
  status: ProductStatus;
  displayOrder: number;
  isActive: boolean;
  packagingOptions?: string[];
  specifications?: Record<string, string>;
}

export interface CategoryFamily {
  id: string;
  slug: string;
  name: ProductCategoryName;
  headline: string;
  description: string;
  image: string;
  colorScheme: CategoryTheme;
  sampleProducts: string[];
}

export interface ProductSpotlightItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryName;
  badge: string;
  description: string;
  applications: string[];
  image: string;
  colorTheme: string;
}
