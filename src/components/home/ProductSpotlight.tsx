import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useProducts } from '../../query/useProductsQuery';
import type { ProductSpotlightItem } from '../../types/product';
import { SectionHeading, ApplicationChip } from '../common/CommonUI';
import { PrimaryButton, WhatsAppButton } from '../common/Buttons';

export const ProductSpotlightItemCard: React.FC<{
  item: ProductSpotlightItem;
  index: number;
}> = ({ item, index }) => {
  const isReversed = index % 2 === 1;

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#D9CABE]/70 shadow-xs hover:shadow-md transition-shadow duration-300`}
    >
      {/* Product Image Column */}
      <div
        className={`lg:col-span-6 relative overflow-hidden rounded-2xl bg-stone-100 aspect-4/3 shadow-xs ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span className="text-xs uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-full bg-[#2C190F] text-white shadow-xs">
            {item.badge}
          </span>
        </div>
      </div>

      {/* Product Description & Content Column */}
      <div className={`lg:col-span-6 flex flex-col justify-center ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <span className="text-xs uppercase font-bold tracking-widest text-[#496845] mb-2">
          {item.category}
        </span>

        <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C190F] tracking-tight mb-4">
          {item.name}
        </h3>

        <p className="text-base text-[#4A3E38] leading-relaxed mb-6">
          {item.description}
        </p>

        {/* Industrial Application Tags */}
        <div className="mb-8">
          <strong className="block text-xs uppercase tracking-wider text-[#736760] font-bold mb-3">
            Recommended Commercial Applications
          </strong>
          <div className="flex flex-wrap gap-2">
            {item.applications.map((app, idx) => (
              <ApplicationChip key={idx} label={app} />
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#F2ECE3]">
          <PrimaryButton to={`/request-sample?product=${item.slug}`} className="text-sm">
            <span>Request Sample</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </PrimaryButton>
          <WhatsAppButton productName={item.name} className="text-sm" />
        </div>
      </div>
    </div>
  );
};

export const ProductSpotlights: React.FC = () => {
  const { data: products = [], isLoading, error, refetch } = useProducts();

  // Pick up to 3 featured active products dynamically from live API
  const spotlightProducts: ProductSpotlightItem[] = products.slice(0, 3).map((prod) => ({
    id: prod.id,
    slug: prod.slug,
    name: prod.name,
    category: prod.category,
    badge: prod.unitPrice ? `₹${prod.unitPrice} / Unit` : 'Wholesale Grade',
    description: prod.shortDescription || prod.fullDescription,
    applications:
      prod.applications && prod.applications.length > 0
        ? prod.applications
        : ['Culinary & Food Processing', 'Industrial Wholesale Formulations'],
    image:
      prod.imageUrl ||
      prod.image ||
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
  }));

  return (
    <section className="py-24 bg-[#FAF6ED] border-y border-[#D9CABE]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ingredient Spotlights"
          title="Engineered for Consistency & Stability"
          subtitle="Discover our certified commercial agricultural products, processed under strict quality and batch control."
          centered={true}
        />

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-3 border-stone-200 border-t-[#2D4739] animate-spin" />
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                Loading ingredient spotlights...
              </span>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-red-200 p-6 max-w-md mx-auto">
            <p className="text-sm text-red-600 mb-4">Unable to load ingredient spotlights.</p>
            <button
              onClick={() => refetch()}
              className="text-xs font-semibold px-4 py-2 bg-[#2D4739] text-white rounded-lg hover:bg-[#203328] transition-colors"
            >
              Retry
            </button>
          </div>
        ) : spotlightProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#D9CABE] p-8 max-w-md mx-auto">
            <p className="text-sm text-[#736760]">No spotlight products available in catalogue.</p>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-16">
            {spotlightProducts.map((item, idx) => (
              <ProductSpotlightItemCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
