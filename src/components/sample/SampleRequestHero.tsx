import React from 'react';
import { Breadcrumb } from '../common/CommonUI';

/**
 * SampleRequestHero Component
 * Full-width visual banner for B2B commercial sample requests with dark overlay.
 */
export const SampleRequestHero: React.FC = () => {
  return (
    <section className="relative isolate w-full min-h-[420px] sm:min-h-[460px] flex items-center bg-[#2C190F] overflow-hidden">
      {/* Background Produce Image */}
      <img
        src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1920&q=80"
        alt="Dehydrated agro products and botanical evaluation ingredients"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark Multi-Stop Gradient Overlay */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/40"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Request a Sample' }]}
            className="text-white/80 py-0 [&_span]:text-white [&_a]:text-white/80 [&_a:hover]:text-white [&_svg]:text-white/60"
          />
        </div>

        <div className="max-w-3xl">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#E0B85C] bg-[#496845]/90 border border-white/20 px-3.5 py-1.5 rounded-full mb-4 shadow-xs">
            Commercial R&amp;D Trials
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-bold tracking-tight leading-tight mb-4 drop-shadow-md">
            Request Product Evaluation Samples
          </h1>

          <p className="text-base sm:text-lg text-[#F8F6F0] text-white/95 leading-relaxed font-normal max-w-2xl drop-shadow-xs">
            We provide laboratory testing lots and trial evaluation samples to verified food manufacturers, seasoning compounders, and institutional culinary developers.
          </p>
        </div>
      </div>
    </section>
  );
};
