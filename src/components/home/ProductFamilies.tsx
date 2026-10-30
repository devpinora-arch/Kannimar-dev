import React from 'react';
import { CATEGORY_FAMILIES } from '../../data/homeContent';
import { SectionHeading } from '../common/CommonUI';
import { ProductCategoryCard } from '../common/ProductCards';

export const ProductFamilies: React.FC = () => {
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
          {CATEGORY_FAMILIES.slice(0, 3).map((family) => (
            <ProductCategoryCard key={family.id} family={family} />
          ))}
        </div>

        {/* Second Row: 2 Cards Centered on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8 mt-8">
          {CATEGORY_FAMILIES.slice(3, 5).map((family) => (
            <ProductCategoryCard key={family.id} family={family} />
          ))}
        </div>
      </div>
    </section>
  );
};
