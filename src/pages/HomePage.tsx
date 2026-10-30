import React from 'react';
import { HomeHero } from '../components/home/HomeHero';
import { ProductFamilies } from '../components/home/ProductFamilies';
import { KapSpicesBanner } from '../components/home/KapSpicesBanner';
import { ProductSpotlights } from '../components/home/ProductSpotlight';
import { BulkEnquiryCTA } from '../components/home/BulkEnquiryCTA';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Section B — Main Hero */}
      <HomeHero />

      {/* Section C — Five Families of Flavour */}
      <ProductFamilies />

      {/* Section D — KAP Spices Promotional Banner */}
      <KapSpicesBanner />

      {/* Section E — Product Spotlights (Mango, Beetroot, Moringa, Tomato) */}
      <ProductSpotlights />

      {/* Section F — Bulk Supply Enquiry CTA */}
      <BulkEnquiryCTA />
    </div>
  );
};
