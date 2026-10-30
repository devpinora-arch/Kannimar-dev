import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/productsData';

/**
 * ProductExpertise Component
 * Displays the 5 core product families reusing canonical category definitions
 * from Stage 4. Each category card links directly to its section on /products.
 */
export const ProductExpertise: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-y border-[#D9CABE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Core Ingredient Portfolios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Five Focused Product Families
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            Our ingredient range is structured across five distinct botanical classifications, offering food creators high flavor retention and uniform mesh granulation.
          </p>
        </div>

        {/* 5 Product Families Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group bg-[#F8F6F0] rounded-3xl border border-[#D9CABE] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Image Header */}
                <div className="relative aspect-16/10 overflow-hidden bg-stone-200">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Category Number Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#2C190F] font-serif font-bold text-xs shadow-xs">
                    Family {category.number}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <span className="text-[11px] uppercase font-bold tracking-wider text-[#496845] block mb-1">
                    {category.name}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-3 leading-snug group-hover:text-[#496845] transition-colors">
                    {category.headline}
                  </h3>
                  <p className="text-sm text-[#736760] leading-relaxed line-clamp-3 mb-4">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Action Link to Products Section */}
              <div className="px-6 pb-6 pt-2 border-t border-[#D9CABE]/50">
                <Link
                  to={`/products#${category.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-[#496845] hover:text-[#2D4739] group/link transition-colors"
                >
                  <span>Explore {category.name}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Global Catalogue Link */}
        <div className="mt-12 text-center">
          <Link
            to="/products"
            className="inline-flex items-center text-sm font-semibold text-[#ED8619] hover:text-[#D77611] underline underline-offset-4"
          >
            Browse Complete Technical Catalogue with Specifications &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};
