import React from 'react';
import { Target, Compass, AlertCircle } from 'lucide-react';

/**
 * MissionVision Component
 * Two branded cards for Mission and Vision statements with green and orange accents.
 * Marked clearly as draft marketing statements requiring formal business verification.
 */
export const MissionVision: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F4F1EA] border-y border-[#D9CABE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Guiding Principles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] tracking-tight">
            Our Mission & Vision
          </h2>
          <p className="text-sm sm:text-base text-[#736760] mt-3">
            The values shaping our commitment to reliable agricultural ingredient processing and B2B partnerships.
          </p>
        </div>

        {/* Two Branded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Mission Card (Green Accent) */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#A3C2A0]/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#EBF2EC] rounded-bl-full -z-0 opacity-60" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#496845]">
                  Purpose & Action
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-4">
                Our Mission
              </h3>

              <p className="text-base sm:text-lg text-[#4A3E38] leading-relaxed italic mb-6">
                &ldquo;To make agricultural ingredients more accessible to food businesses through a focused range of vegetable, fruit, and spice products.&rdquo;
              </p>

              <p className="text-sm text-[#736760] leading-relaxed">
                By bridging farm sourcing with dehydration practices, we strive to simplify supply chains, reduce seasonal dependencies, and provide clean ingredient options for commercial kitchens.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#D9CABE]/50 flex items-center gap-2 text-xs text-[#736760] relative z-10">
              <AlertCircle className="w-4 h-4 text-[#496845] shrink-0" />
              <span>Draft statement for corporate review and operational alignment.</span>
            </div>
          </div>

          {/* Vision Card (Orange Accent) */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#F2C8B5]/60 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDF2EC] rounded-bl-full -z-0 opacity-60" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#ED8619]">
                  Long-Term Aspiration
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-4">
                Our Vision
              </h3>

              <p className="text-base sm:text-lg text-[#4A3E38] leading-relaxed italic mb-6">
                &ldquo;To build a trusted identity for KANNIMAR through product quality, responsive service, and long-term business relationships.&rdquo;
              </p>

              <p className="text-sm text-[#736760] leading-relaxed">
                We envision KANNIMAR as a recognized benchmark in natural agro-processing, celebrated for consistent ingredient specifications, ethical collaboration, and dependable service.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#D9CABE]/50 flex items-center gap-2 text-xs text-[#736760] relative z-10">
              <AlertCircle className="w-4 h-4 text-[#ED8619] shrink-0" />
              <span>Draft statement for corporate review and operational alignment.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
