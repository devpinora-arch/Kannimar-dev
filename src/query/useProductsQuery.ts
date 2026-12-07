import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../services/productService';
import { queryKeys } from './queryClient';
import type { Category, Product } from '../types/product';

/**
 * Hook to fetch and cache public category list
 */
export function useCategories() {
  return useQuery<Category[]>({
    queryKey: queryKeys.products.categories,
    queryFn: () => ProductService.getCategories(),
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
}

/**
 * Hook to fetch and cache public product list with filtering & search
 * Stale time: 2 minutes (as specified in Phase 2 requirements)
 */
export function useProducts(params?: { categorySlug?: string; search?: string }) {
  return useQuery<Product[]>({
    queryKey: queryKeys.products.list(params),
    queryFn: () => ProductService.getProducts(params),
    staleTime: 2 * 60 * 1000, // 2 minutes freshness
  });
}

/**
 * Hook to fetch and cache a single product by slug or ID
 * Stale time: 5 minutes (as specified in Phase 2 requirements)
 */
export function useProductBySlug(slug?: string) {
  return useQuery<Product | null>({
    queryKey: queryKeys.products.detail(slug || ''),
    queryFn: () => (slug ? ProductService.getProductBySlug(slug) : Promise.resolve(null)),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000, // 5 minutes freshness
  });
}

/**
 * Hook to fetch and cache related products
 * Stale time: 5 minutes
 */
export function useRelatedProducts(slug?: string, categoryId?: string, limit = 3) {
  return useQuery<Product[]>({
    queryKey: queryKeys.products.related(slug || '', categoryId || ''),
    queryFn: () =>
      slug && categoryId
        ? ProductService.getRelatedProducts(slug, categoryId, limit)
        : Promise.resolve([]),
    enabled: Boolean(slug && categoryId),
    staleTime: 5 * 60 * 1000,
  });
}

