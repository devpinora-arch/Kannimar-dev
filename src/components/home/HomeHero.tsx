import React from 'react';
import { ArrowRight, FileCheck } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from '../common/Buttons';

export const HomeHero: React.FC = () => {
  return (
    <section className="relative isolate w-full min-h-[620px] sm:min-h-[680px] lg:min-h-[720px] flex items-center bg-[#2C190F] overflow-hidden">
      {/* Background Produce Image with LCP Optimization */}
      <img
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80"
        srcSet="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=640&q=80 640w, https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1024&q=80 1024w, https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80 1920w"
        sizes="100vw"
        width={1920}
        height={1080}
        loading="eager"
        decoding="sync"
        {...({ fetchPriority: 'high' } as any)}
        alt="Fresh agricultural produce and farm harvest"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark Multi-Stop Gradient Overlay for High Text Legibility */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/35"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#496845]/90 border border-white/20 text-white text-xs uppercase tracking-widest font-semibold mb-6 shadow-sm">
            <span>Premium Agro Dehydration</span>
          </div>

          {/* Main White Serif Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-bold tracking-tight leading-[1.15] mb-6 drop-shadow-md">
            Pure Agricultural Harvest, Engineered for Global Food Formulations
          </h1>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg lg:text-xl text-[#F8F6F0] text-white/95 leading-relaxed font-normal mb-8 max-w-2xl drop-shadow-xs">
            From the fertile farm heartlands to precision thermal processing. We supply 100% natural, clean-label dehydrated vegetable powders, spray-dried fruits, and authentic heritage spices to food manufacturers worldwide.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <PrimaryButton to="/products" className="group">
              <span>Explore Product Catalogue</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </PrimaryButton>

            <SecondaryButton to="/request-sample" variant="outline" className="group">
              <FileCheck className="w-4 h-4 mr-2 text-[#E0B85C]" />
              <span>Request Commercial Samples</span>
            </SecondaryButton>
          </div>

          {/* Trust Highlights Micro-bar */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-white/80">
            <div>
              <strong className="block text-2xl font-serif text-white font-bold">100%</strong>
              <span className="text-xs uppercase tracking-wider text-white/60">Natural Purity</span>
            </div>
            <div>
              <strong className="block text-2xl font-serif text-white font-bold">&lt; 5.0%</strong>
              <span className="text-xs uppercase tracking-wider text-white/60">Standard Moisture</span>
            </div>
            <div>
              <strong className="block text-2xl font-serif text-white font-bold">Zero</strong>
              <span className="text-xs uppercase tracking-wider text-white/60">Artificial Fillers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
