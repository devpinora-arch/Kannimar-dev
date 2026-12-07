import React from 'react';
import { CATEGORY_FAMILIES } from '../../data/homeContent';
import { useProducts } from '../../query/useProductsQuery';
import { SectionHeading } from '../common/CommonUI';
import { ProductCategoryCard } from '../common/ProductCards';

export const ProductFamilies: React.FC = () => {
  const { data: products = [] } = useProducts();

  // Dynamically map active products to each category family
  const familiesWithRealProducts = CATEGORY_FAMILIES.map((fam) => {
    const targetCatId = fam.id.replace('fam-', 'cat-');
    const matchingProducts = products
      .filter((p) => p.categoryId === targetCatId)
      .map((p) => p.name);

    return {
      ...fam,
      sampleProducts:
        matchingProducts.length > 0
          ? matchingProducts.slice(0, 5)
          : ['Commercial Grade', 'Quality Certified', 'Batch Tested'],
    };
  });

  return (
    <section className="py-20 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="Specialized Product Lines"
          title="Five Families of Flavour"
          subtitle="Explore our comprehensive agricultural processing spectrum, tailored for seasoning blends, bakery premixes, nutraceuticals, and ready-to-eat formulations."
          centered={true}
        />

        {/* 5 Cards Grid: 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {familiesWithRealProducts.slice(0, 3).map((family) => (
            <ProductCategoryCard key={family.id} family={family} />
          ))}
        </div>

        {/* Second Row: 2 Cards Centered on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8 mt-8">
          {familiesWithRealProducts.slice(3, 5).map((family) => (
            <ProductCategoryCard key={family.id} family={family} />
          ))}
        </div>
      </div>
    </section>
  );
};
