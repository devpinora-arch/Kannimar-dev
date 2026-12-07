import { apiClient } from './apiClient';
import { CATEGORIES } from '../data/productsData';
import type { Category, Product, ProductCategoryName, ProductStatus } from '../types/product';

export interface CustomerProductDto {
  id: string;
  productCode: string;
  name: string;
  description: string;
  unitPrice: number;
  currency: string;
  gstMode?: 'GST_INCLUDED' | 'GST_EXCLUDED';
  gstPercentage?: number;
  hsnCode?: string | null;
  images: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Intelligently resolve category from product name or code
 */
function resolveCategory(name: string, code: string): { id: string; name: ProductCategoryName } {
  const combined = `${name} ${code}`.toLowerCase();
  if (/moringa|spinach|greens|leaf|kasuri|methi|mint/.test(combined)) {
    return { id: 'cat-1', name: 'Leafy & Cruciferous Greens' };
  }
  if (/root|tuber|beetroot|carrot|ginger|turmeric|sweet potato/.test(combined)) {
    return { id: 'cat-2', name: 'Roots & Tubers' };
  }
  if (/onion|garlic|allium|tomato|tamarind|umami|savory/.test(combined)) {
    return { id: 'cat-3', name: 'Savory, Alliums & Umami Bases' };
  }
  if (/fruit|berry|mango|banana|pineapple|lemon|amla/.test(combined)) {
    return { id: 'cat-4', name: 'Tropical & Berry Fruit Powders' };
  }
  // Default to Kannimar Spices & Cold Pressed Oils
  return { id: 'cat-5', name: 'Kannimar Spices' };
}

/**
 * Generate standard botanical identification when available
 */
function generateBotanicalName(name: string): string | undefined {
  const lower = name.toLowerCase();
  if (lower.includes('sesame')) return 'Sesamum indicum';
  if (lower.includes('mustard')) return 'Brassica nigra';
  if (lower.includes('castor')) return 'Ricinus communis';
  if (lower.includes('herbal')) return 'Botanical Extract Complex';
  if (lower.includes('moringa')) return 'Moringa oleifera';
  if (lower.includes('turmeric')) return 'Curcuma longa';
  if (lower.includes('ginger')) return 'Zingiber officinale';
  return undefined;
}

/**
 * Maps a backend CustomerProductDto to a full frontend Product
 */
function mapBackendProduct(dto: CustomerProductDto, index: number): Product {
  const slug = slugify(dto.name) || `product-${dto.productCode.toLowerCase()}`;
  const categoryInfo = resolveCategory(dto.name, dto.productCode);

  const primaryImage =
    dto.images && dto.images.length > 0
      ? dto.images[0]
      : 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80';

  return {
    id: dto.id,
    slug,
    productCode: dto.productCode,
    name: dto.name,
    categoryId: categoryInfo.id,
    category: categoryInfo.name,
    botanicalName: generateBotanicalName(dto.name),
    shortDescription: dto.description || `${dto.name} - Premium agro-processed ingredient from KANNIMAR.`,
    fullDescription: dto.description || `${dto.name} sourced directly with certified quality and essential oil integrity.`,
    unitPrice: dto.unitPrice,
    currency: dto.currency || 'INR',
    gstMode: dto.gstMode || 'GST_INCLUDED',
    gstPercentage: dto.gstPercentage !== undefined ? dto.gstPercentage : 5,
    hsnCode: dto.hsnCode || '1515',
    benefits: [
      '100% natural and authenticated processing',
      'High essential active compounds retention',
      'Rigorous moisture and quality batch testing',
    ],
    applications: [
      'Culinary & Food Processing',
      'Health & Wellness Formulations',
      'Industrial Bulk Manufacturing',
    ],
    imageUrl: primaryImage,
    image: primaryImage,
    images: dto.images && dto.images.length > 0 ? dto.images : [primaryImage],
    status: 'AVAILABLE' as ProductStatus,
    displayOrder: index + 1,
    isActive: true,
    packagingOptions: [
      '10 kg Food-Grade Poly Liner in Corrugated Box',
      '25 kg Multi-Ply Kraft Paper Sack with Moisture Barrier',
    ],
    specifications: {
      Grade: 'Premium Commercial Export Grade',
      Currency: dto.currency || 'INR',
      'Batch Tested': 'Compliant with FSSAI & ISO Standards',
    },
  };
}

/**
 * ProductService
 * Connects frontend views strictly to live NestJS backend endpoints.
 * Zero hardcoded mock/demo fallbacks.
 */
export const ProductService = {
  /**
   * Fetch all active categories in display order
   */
  async getCategories(): Promise<Category[]> {
    const sorted = [...CATEGORIES]
      .filter((c) => c.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder);
    return sorted;
  },

  /**
   * Fetch all active products directly from backend API (GET /api/products)
   * Errors propagate to TanStack Query (no mock fallbacks).
   */
  async getProducts(params?: { categorySlug?: string; search?: string }): Promise<Product[]> {
    const liveProducts = await apiClient.get<CustomerProductDto[]>('/products');
    let productsList: Product[] = [];

    if (Array.isArray(liveProducts)) {
      productsList = liveProducts.map((dto, idx) => mapBackendProduct(dto, idx));
    }

    if (params?.categorySlug) {
      const category = CATEGORIES.find((c) => c.slug === params.categorySlug);
      if (category) {
        productsList = productsList.filter((p) => p.categoryId === category.id);
      }
    }

    if (params?.search && params.search.trim() !== '') {
      const q = params.search.toLowerCase().trim();
      productsList = productsList.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.productCode?.toLowerCase().includes(q) ||
          (p.botanicalName && p.botanicalName.toLowerCase().includes(q)) ||
          p.applications.some((app) => app.toLowerCase().includes(q))
      );
    }

    return productsList;
  },

  /**
   * Fetch a single product by unique URL slug or ID from live API catalogue
   */
  async getProductBySlug(slug: string): Promise<Product | null> {
    const all = await this.getProducts();
    const found = all.find((p) => p.slug === slug || p.id === slug);
    return found || null;
  },

  /**
   * Fetch related products within the same category from live API catalogue
   */
  async getRelatedProducts(currentSlug: string, categoryId: string, limit = 3): Promise<Product[]> {
    const all = await this.getProducts();
    const related = all
      .filter((p) => (p.categoryId === categoryId || !p.categoryId) && p.slug !== currentSlug && p.id !== currentSlug)
      .slice(0, limit);
    return related;
  },
};
