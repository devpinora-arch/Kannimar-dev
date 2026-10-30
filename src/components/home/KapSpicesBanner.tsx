import React from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { PrimaryButton } from '../common/Buttons';

export const KapSpicesBanner: React.FC = () => {
  return (
    <section className="relative py-24 bg-[#1C140E] text-white overflow-hidden">
      {/* Dark Botanical / Pepper-Vine Background Image */}
      <img
        src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1920&q=80"
        alt="Dark botanical whole spice harvest"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />

      {/* Radial Gradient Overlay for Visual Depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C140E] via-[#1C140E]/90 to-[#1C140E]/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and Story */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0B85C]/15 border border-[#E0B85C]/30 text-[#E0B85C] text-xs uppercase tracking-widest font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Specialty Division</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              KAP Spices: Heritage Aromas, Modern Purity
            </h2>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8">
              Engineered for commercial blenders and institutional spice packers. Our whole and ground spices undergo automated destoning, magnetic separation, cryogenic grinding, and sealed moisture-barrier containment to retain delicate volatile oils.
            </p>

            {/* Spice Categories Chips */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {['Malabar Black Pepper', 'Cumin (Jeera)', 'Coriander Seeds', 'Fennel Seeds', 'Dry Ginger', 'Red Chili Flakes'].map((spice, idx) => (
                <span
                  key={idx}
                  className="text-xs uppercase font-medium px-3 py-1.5 rounded-md bg-white/10 text-white/90 border border-white/15"
                >
                  {spice}
                </span>
              ))}
            </div>

            <PrimaryButton to="/products?category=kannimar-spices" className="group">
              <span>Explore Kannimar Spices</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </PrimaryButton>
          </div>

          {/* Right Column: Wholesale Specifications Highlights */}
          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xs">
            <h3 className="font-serif text-xl font-bold text-[#E0B85C] mb-4">
              Commercial Supply Highlights
            </h3>

            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Cold Grinding & Thermal Preservation</strong>
                  <span>Low friction heat preserves volatile pinene, piperine, and essential aroma esters.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Standardized Granulation & Mesh</strong>
                  <span>Available from coarse cracked seeds to micronized 100-mesh fine powder.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Nitrogen-Flushed Barrier Packaging</strong>
                  <span>Protects against ambient humidity, mold, and aromatic degradation during transit.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
