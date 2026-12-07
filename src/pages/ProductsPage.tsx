import React, { useEffect } from 'react';
import { PackageOpen } from 'lucide-react';
import { ProductsHero } from '../components/products/ProductsHero';
import { ProductCategorySection } from '../components/products/ProductCategorySection';
import { useCategories, useProducts } from '../query/useProductsQuery';
import { LoadingState, ErrorState } from '../components/common/LayoutUtils';
import { BulkEnquiryCTA } from '../components/home/BulkEnquiryCTA';

export const ProductsPage: React.FC = () => {
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const {
    data: products = [],
    isLoading: prodsLoading,
    error: prodsError,
    refetch,
  } = useProducts();

  const isLoading = catsLoading || prodsLoading;
  const error = prodsError ? (prodsError as Error).message || 'Failed to load products' : null;

  useEffect(() => {
    document.title = 'Product Catalogue | KANNIMAR Agro Processing';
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
          <ErrorState message={error} onRetry={() => refetch()} />
        </div>
      ) : products.length === 0 ? (
        <div className="py-24 max-w-md mx-auto text-center px-4">
          <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto mb-4">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">No Products in Catalogue</h3>
          <p className="text-sm text-[#736760] leading-relaxed mb-6">
            There are currently no active products published in our live catalog. Please refresh or contact sales for wholesale orders.
          </p>
          <button
            onClick={() => refetch()}
            className="px-6 py-2.5 bg-[#2D4739] text-white text-sm font-semibold rounded-xl hover:bg-[#203328] transition-colors shadow-xs"
          >
            Refresh Catalogue
          </button>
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
