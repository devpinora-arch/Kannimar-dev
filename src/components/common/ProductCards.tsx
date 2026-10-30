import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryFamily, Product } from '../../types/product';
import { ApplicationChip, BenefitList } from './CommonUI';
import { PrimaryButton, WhatsAppButton } from './Buttons';

export const ProductCategoryCard: React.FC<{
  family: CategoryFamily;
  className?: string;
}> = ({ family, className = '' }) => {
  // Mapping color schemes to distinct border and badge palettes
  const colorMap = {
    green: {
      badge: 'bg-[#2D4739] text-white',
      border: 'border-[#A3C2A0]/50 hover:border-[#496845]',
      accentBg: 'bg-[#EBF2EC]',
      tagBg: 'bg-[#EBF2EC] text-[#2D4739]',
    },
    peach: {
      badge: 'bg-[#B8562E] text-white',
      border: 'border-[#F2C8B5]/50 hover:border-[#C6653B]',
      accentBg: 'bg-[#FDF2EC]',
      tagBg: 'bg-[#FDF2EC] text-[#C6653B]',
    },
    gold: {
      badge: 'bg-[#8C6210] text-white',
      border: 'border-[#F3DF9F]/50 hover:border-[#C99424]',
      accentBg: 'bg-[#FCF8EC]',
      tagBg: 'bg-[#FCF8EC] text-[#7A5812]',
    },
    pink: {
      badge: 'bg-[#BC3D6A] text-white',
      border: 'border-[#F5BCD0]/50 hover:border-[#BC3D6A]',
      accentBg: 'bg-[#FDF0F5]',
      tagBg: 'bg-[#FDF0F5] text-[#BC3D6A]',
    },
    beige: {
      badge: 'bg-[#4A3525] text-white',
      border: 'border-[#D9CABE]/50 hover:border-[#4A3525]',
      accentBg: 'bg-[#F7F3EE]',
      tagBg: 'bg-[#F7F3EE] text-[#4A3525]',
    },
  }[family.colorScheme];

  return (
    <article
      className={`group relative flex flex-col bg-white rounded-2xl overflow-hidden border ${colorMap.border} shadow-sm hover:shadow-lg transition-all duration-300 ${className}`}
    >
      {/* Category Image Container with Dark Gradient Overlay */}
      <div className="relative isolate h-56 sm:h-64 w-full overflow-hidden bg-stone-100">
        <img
          src={family.image}
          alt={family.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
          loading="lazy"
        />
        <div
          className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/10 pointer-events-none"
          aria-hidden="true"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className={`text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow-sm ${colorMap.badge}`}>
            {family.name}
          </span>
        </div>

        {/* Headline over gradient */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <h3 className="card-title-white font-serif text-xl sm:text-2xl font-bold leading-tight text-white drop-shadow-md">
            {family.headline}
          </h3>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex-1 flex flex-col p-6">
        <p className="text-sm text-[#4A3E38] leading-relaxed mb-4">
          {family.description}
        </p>

        {/* Visible Product Names */}
        <div className="mb-6">
          <strong className="block text-xs uppercase tracking-wider text-[#5C504A] font-bold mb-2">
            Featured Products
          </strong>
          <div className="flex flex-wrap gap-1.5">
            {family.sampleProducts.map((prod, idx) => (
              <span
                key={idx}
                className={`text-xs px-2.5 py-1 rounded-md font-medium ${colorMap.tagBg}`}
              >
                {prod}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Navigation Action */}
        <div className="mt-auto pt-4 border-t border-[#F2ECE3] flex items-center justify-between">
          <Link
            to={`/products?category=${family.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#496845] hover:text-[#2C190F] group/link"
          >
            <span>Explore Category Products</span>
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const ProductDetailCard: React.FC<{
  product: Product;
  className?: string;
}> = ({ product, className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl overflow-hidden border border-[#D9CABE] shadow-sm p-6 sm:p-8 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Product Image */}
        <div className="relative rounded-xl overflow-hidden bg-stone-100 aspect-4/3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-[#496845] text-white">
              {product.category}
            </span>
          </div>
        </div>

        {/* Product Metadata & Actions */}
        <div className="flex flex-col">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-1">
            {product.name}
          </h1>
          {product.botanicalName && (
            <p className="text-sm italic text-[#736760] mb-3">
              Botanical Name: {product.botanicalName}
            </p>
          )}

          <p className="text-sm sm:text-base text-[#4A3E38] leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Key Benefits */}
          <div className="mb-6">
            <h4 className="text-sm uppercase tracking-wider font-bold text-[#2C190F] mb-3">
              Key Benefits
            </h4>
            <BenefitList benefits={product.benefits} />
          </div>

          {/* Industrial Applications */}
          <div className="mb-8">
            <h4 className="text-sm uppercase tracking-wider font-bold text-[#2C190F] mb-3">
              Key Applications
            </h4>
            <div className="flex flex-wrap gap-2">
              {product.applications.map((app, idx) => (
                <ApplicationChip key={idx} label={app} />
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-[#F2ECE3]">
            <PrimaryButton to={`/request-sample?product=${product.slug}`}>
              Request Product Sample
            </PrimaryButton>
            <WhatsAppButton productName={product.name} />
          </div>
        </div>
      </div>
    </div>
  );
};
