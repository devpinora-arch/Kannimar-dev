import React from 'react';
import { CATEGORIES } from '../../data/productsData';

export const ProductsHero: React.FC = () => {
  return (
    <section className="relative isolate w-full min-h-[420px] sm:min-h-[480px] flex items-center bg-[#2C190F] overflow-hidden">
      {/* Background Produce Image */}
      <img
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80"
        alt="Dehydrated agricultural ingredients and botanical harvest"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark Multi-Stop Gradient Overlay */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/35"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="max-w-3xl">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#E0B85C] bg-[#496845]/90 border border-white/20 px-3.5 py-1.5 rounded-full mb-4 shadow-xs">
            Commercial Ingredient Portfolio
          </span>

          <h1 className="relative z-20 font-serif text-2xl sm:text-4xl lg:text-5xl text-white font-bold tracking-tight leading-tight mb-4 drop-shadow-md">
            Dehydrated Powders, Flakes &amp; Pure Agro Ingredients
          </h1>

          <p className="text-base sm:text-lg text-[#F8F6F0] text-white/95 leading-relaxed font-normal mb-8 max-w-2xl drop-shadow-xs">
            Sourced directly at peak farm-gate maturity and processed through precision thermal dehydration. Engineered for seasoning blenders, bakery premixes, nutraceuticals, and industrial food applications.
          </p>

          {/* Category Anchor Navigation Pills */}
          <div className="pt-2">
            <span className="block text-xs uppercase font-bold tracking-wider text-white/70 mb-3">
              Jump to Category:
            </span>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.slug}`}
                  className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/25 text-white border border-white/20 transition-colors backdrop-blur-xs"
                >
                  <span className="text-[#E0B85C] mr-1.5">{cat.number}.</span>
                  <span>{cat.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
