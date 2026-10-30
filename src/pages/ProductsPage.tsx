import React, { useEffect, useState } from 'react';
import { ProductsHero } from '../components/products/ProductsHero';
import { ProductCategorySection } from '../components/products/ProductCategorySection';
import { ProductService } from '../services/productService';
import type { Category, Product } from '../types/product';
import { LoadingState, ErrorState } from '../components/common/LayoutUtils';
import { BulkEnquiryCTA } from '../components/home/BulkEnquiryCTA';

export const ProductsPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Product Catalogue | KANNIMAR Agro Processing';

    const loadData = async () => {
      try {
        setIsLoading(true);
        const [cats, prods] = await Promise.all([
          ProductService.getCategories(),
          ProductService.getProducts(),
        ]);
        setCategories(cats);
        setProducts(prods);
        setError(null);
      } catch {
        setError('Failed to load product catalogue. Please check connection and try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="flex flex-col w-full bg-[#F8F6F0]">
      {/* Products Page Hero */}
      <ProductsHero />

      {/* Content Area */}
      {isLoading ? (
        <div className="py-20">
          <LoadingState message="Loading agricultural ingredient catalogue..." />
        </div>
      ) : error ? (
        <div className="py-20">
          <ErrorState message={error} onRetry={() => window.location.reload()} />
        </div>
      ) : (
        <div className="flex flex-col w-full">
          {/* Five Category Sections in Canonical Order */}
          {categories.map((category) => {
            const categoryProducts = products.filter((p) => p.categoryId === category.id);
            return (
              <ProductCategorySection
                key={category.id}
                category={category}
                products={categoryProducts}
              />
            );
          })}
        </div>
      )}

      {/* Bulk Supply CTA */}
      <BulkEnquiryCTA />
    </div>
  );
};

export default ProductsPage;
