import { CATEGORIES, PRODUCTS } from '../data/productsData';
import type { Category, Product } from '../types/product';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
}

/**
 * ProductService
 * Provides typed frontend service methods for fetching product categories and items.
 * Currently backed by verified local data adapter with identical schema to the planned
 * NestJS backend endpoints:
 *   - GET /api/v1/categories
 *   - GET /api/v1/products
 *   - GET /api/v1/products/:slug
 */
export const ProductService = {
  /**
   * Fetch all active categories in display order
   */
  async getCategories(): Promise<Category[]> {
    // Simulated network resolution
    return new Promise((resolve) => {
      setTimeout(() => {
        const sorted = [...CATEGORIES]
          .filter((c) => c.isActive)
          .sort((a, b) => a.displayOrder - b.displayOrder);
        resolve(sorted);
      }, 50);
    });
  },

  /**
   * Fetch all products with optional category filtering and search
   */
  async getProducts(params?: { categorySlug?: string; search?: string }): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let results = [...PRODUCTS].filter((p) => p.isActive);

        if (params?.categorySlug) {
          const category = CATEGORIES.find((c) => c.slug === params.categorySlug);
          if (category) {
            results = results.filter((p) => p.categoryId === category.id);
          }
        }

        if (params?.search && params.search.trim() !== '') {
          const q = params.search.toLowerCase().trim();
          results = results.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.shortDescription.toLowerCase().includes(q) ||
              p.botanicalName?.toLowerCase().includes(q) ||
              p.applications.some((app) => app.toLowerCase().includes(q))
          );
        }

        results.sort((a, b) => a.displayOrder - b.displayOrder);
        resolve(results);
      }, 50);
    });
  },

  /**
   * Fetch a single product by unique URL slug
   */
  async getProductBySlug(slug: string): Promise<Product | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = PRODUCTS.find((p) => p.slug === slug && p.isActive);
        resolve(product || null);
      }, 50);
    });
  },

  /**
   * Fetch related products within the same category
   */
  async getRelatedProducts(currentSlug: string, categoryId: string, limit = 3): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const related = PRODUCTS.filter(
          (p) => p.categoryId === categoryId && p.slug !== currentSlug && p.isActive
        ).slice(0, limit);
        resolve(related);
      }, 50);
    });
  },
};
