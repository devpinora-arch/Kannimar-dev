import { QueryClient } from '@tanstack/react-query';

/**
 * Standard Query Keys for KANNIMAR E-Commerce V2
 * Provides stable, type-safe keys for request deduplication and targeted cache invalidation.
 */
export const queryKeys = {
  // Public catalog queries
  products: {
    all: ['products'] as const,
    list: (params?: { categorySlug?: string; search?: string }) =>
      ['products', 'list', params || {}] as const,
    detail: (slugOrId: string) => ['products', 'detail', slugOrId] as const,
    related: (slug: string, categoryId: string) =>
      ['products', 'related', slug, categoryId] as const,
    categories: ['categories'] as const,
  },

  // Customer private data - scoped to userId to prevent cross-account cache leakage
  cart: (userId?: string) => ['cart', userId || 'anonymous'] as const,
  orders: {
    list: (userId?: string, page = 1) =>
      ['orders', 'customer', userId || 'anonymous', { page }] as const,
    detail: (orderId: string, userId?: string) =>
      ['orders', 'customer', userId || 'anonymous', orderId] as const,
  },

  // Admin management queries
  admin: {
    dashboard: ['admin', 'dashboard'] as const,
    products: (query?: Record<string, unknown>) =>
      ['admin', 'products', query || {}] as const,
    productDetail: (id: string) => ['admin', 'products', 'detail', id] as const,
    orders: (query?: Record<string, unknown>) =>
      ['admin', 'orders', query || {}] as const,
    orderDetail: (orderId: string) =>
      ['admin', 'orders', 'detail', orderId] as const,
    orderPayments: (orderId: string) =>
      ['admin', 'orders', 'payments', orderId] as const,
    customers: (query?: Record<string, unknown>) =>
      ['admin', 'customers', query || {}] as const,
  },
};

/**
 * Global QueryClient instance with production-grade caching configuration:
 * - Public data staleTime: 2 minutes
 * - Garbage collection time: 10 minutes
 * - Deduplicates simultaneous requests automatically
 * - Retries failed network requests once
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 2 * 60 * 1000, // 2 minutes default freshness
      gcTime: 10 * 60 * 1000, // Keep unused data in memory for 10 minutes
      refetchOnWindowFocus: false, // Prevent jarring refetches on window focus
      refetchOnReconnect: true, // Auto-reconnect refresh
      retry: 1, // Single retry on transient network errors
    },
    mutations: {
      retry: 0,
    },
  },
});

/**
 * Clears private / authenticated queries on logout or account switch.
 * Preserves public product catalog queries.
 */
export function clearPrivateCaches() {
  queryClient.removeQueries({ queryKey: ['cart'] });
  queryClient.removeQueries({ queryKey: ['orders'] });
  queryClient.removeQueries({ queryKey: ['admin'] });
}

/**
 * Invalidates all public and admin product queries when a product is modified,
 * created, deleted, or when its status/image/price/GST configuration is changed.
 */
export function invalidateProductQueries(productIdOrSlug?: string) {
  queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
  if (productIdOrSlug) {
    queryClient.invalidateQueries({
      queryKey: queryKeys.products.detail(productIdOrSlug),
    });
  }
  queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
}

