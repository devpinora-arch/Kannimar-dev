import React from 'react';
import type { Category, Product } from '../../types/product';
import { ProductCard } from './ProductCard';

interface ProductCategorySectionProps {
  category: Category;
  products: Product[];
}

export const ProductCategorySection: React.FC<ProductCategorySectionProps> = ({
  category,
  products,
}) => {
  // Category-specific subtle background and borders
  const bgStyles = {
    green: 'bg-[#F2F6F3] border-t border-[#A3C2A0]/30',
    peach: 'bg-[#FCF5F0] border-t border-[#F2C8B5]/30',
    gold: 'bg-[#FAF7ED] border-t border-[#F3DF9F]/30',
    pink: 'bg-[#FAF3F6] border-t border-[#F5BCD0]/30',
    beige: 'bg-[#F7F4EF] border-t border-[#D9CABE]/30',
  }[category.theme];

  const accentBadge = {
    green: 'bg-[#2D4739] text-white',
    peach: 'bg-[#C6653B] text-white',
    gold: 'bg-[#C99424] text-white',
    pink: 'bg-[#BC3D6A] text-white',
    beige: 'bg-[#4A3525] text-white',
  }[category.theme];

  return (
    <section
      id={category.slug}
      className={`py-16 sm:py-20 scroll-mt-24 ${bgStyles}`}
      aria-labelledby={`heading-${category.slug}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="mb-10 sm:mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full shadow-xs ${accentBadge}`}
            >
              Category {category.number}
            </span>
            <span className="text-xs uppercase font-bold tracking-wider text-[#736760]">
              Wholesale Specifications
            </span>
          </div>

          <h2
            id={`heading-${category.slug}`}
            className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] tracking-tight mb-3"
          >
            {category.name}
          </h2>

          <p className="text-base sm:text-lg text-[#736760] leading-relaxed">
            {category.description}
          </p>
        </div>

        {/* 3-Column Desktop Product Grid, 2-Col Tablet, 1-Col Mobile */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((prod) => (
              <ProductCard key={prod.id} product={prod} theme={category.theme} />
            ))}
          </div>
        ) : (
          <div className="p-6 bg-white/60 rounded-2xl border border-dashed border-[#D9CABE] text-center">
            <p className="text-xs text-[#736760] italic">
              Seasonal harvest in progress. New batch specifications for {category.name} will be published shortly.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
