import React from 'react';
import { Breadcrumb } from '../common/CommonUI';

/**
 * QualityHero Component
 * Full-width visual banner with food-grade agricultural imagery, dark contrast overlay,
 * and white serif typography.
 *
 * Note: Proposed marketing copy pending business approval. Avoids third-party certification claims.
 */
export const QualityHero: React.FC = () => {
  return (
    <section className="relative isolate w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center bg-[#2C190F] overflow-hidden">
      {/* Full-width Processing / Botanical Harvest Photograph */}
      <img
        src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1920&q=80"
        alt="Dehydrated spices and natural agro-processing ingredients"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark Multi-Stop Gradient Overlay for High Text Legibility */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/40"
        aria-hidden="true"
      />

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Quality & Certifications' }]}
            className="text-white/80 py-0 [&_span]:text-white [&_a]:text-white/80 [&_a:hover]:text-white [&_svg]:text-white/60"
          />
        </div>

        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#496845]/90 border border-white/20 text-white text-xs uppercase tracking-widest font-semibold mb-6 shadow-sm">
            <span>Ingredient Integrity &amp; Standards</span>
          </div>

          {/* Large White Serif Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white font-bold tracking-tight leading-[1.15] mb-6 drop-shadow-md">
            Quality at Every Step.
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg lg:text-xl text-[#F8F6F0] text-white/95 leading-relaxed font-normal mb-8 max-w-2xl drop-shadow-xs">
            Explore our approach to ingredient quality, processing, handling, and product information. We focus on clean processing, systematic intake inspection, and dependable commercial fulfillment.
          </p>

          {/* Key Principle Badges */}
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              Natural Botanical Selection
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              Controlled Dehydration
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              Hygienic Barrier Containment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
