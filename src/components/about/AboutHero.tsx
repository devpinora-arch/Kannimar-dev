import React from 'react';
import { Breadcrumb } from '../common/CommonUI';

/**
 * AboutHero Component
 * Full-width visual banner with agricultural imagery, dark contrast overlay,
 * and white serif typography.
 *
 * Note: Marketing copy is proposed editorial draft, not a verified historical company statement.
 */
export const AboutHero: React.FC = () => {
  return (
    <section className="relative isolate w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center bg-[#2C190F] overflow-hidden">
      {/* Full-width Agricultural Photograph */}
      <img
        src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=80"
        alt="Sunlit agricultural farmlands and harvesting fields"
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
            items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
            className="text-white/80 py-0 [&_span]:text-white [&_a]:text-white/80 [&_a:hover]:text-white [&_svg]:text-white/60"
          />
        </div>

        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#496845]/90 border border-white/20 text-white text-xs uppercase tracking-widest font-semibold mb-6 shadow-sm">
            <span>About KANNIMAR Agro Processing</span>
          </div>

          {/* Large White Serif Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white font-bold tracking-tight leading-[1.15] mb-6 drop-shadow-md">
            Rooted in Nature. Crafted for Quality.
          </h1>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg lg:text-xl text-[#F8F6F0] text-white/95 leading-relaxed font-normal mb-8 max-w-2xl drop-shadow-xs">
            Discover KANNIMAR's approach to bringing agricultural ingredients and food-processing expertise together. We focus on transforming seasonal harvests into stable, pure dehydrated powders and heritage spices for food creators.
          </p>

          {/* Quick Pillar Micro-Badges */}
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              Natural Botanicals
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              Controlled Dehydration
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-xs">
              B2B Commercial Supply
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
