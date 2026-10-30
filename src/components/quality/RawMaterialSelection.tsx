import React from 'react';
import { Info, Check } from 'lucide-react';
import { RAW_MATERIAL_TOPICS } from '../../data/qualityContent';

/**
 * RawMaterialSelection Component
 * Presents proposed intake and raw material screening topics:
 * 1. Ingredient Identification, 2. Raw Material Condition, 3. Visual Inspection, 4. Supplier Documentation.
 *
 * Strict constraint: Clearly marked as proposed industry process guidelines pending formal verification.
 */
export const RawMaterialSelection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-white border-y border-[#D9CABE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Intake Screening Principles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Raw Material Selection &amp; Intake
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            Dehydration concentrates existing qualities; hence, high-standard finished powders begin with the rigorous screening of raw agricultural botanicals.
          </p>
        </div>

        {/* Business Verification Notice Banner */}
        <div className="mb-12 p-4 rounded-2xl bg-[#FAF6ED] border border-[#F3DF9F] flex items-start gap-3 max-w-4xl mx-auto text-[#736760] text-xs sm:text-sm">
          <Info className="w-5 h-5 text-[#ED8619] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#2C190F] font-semibold">Content Verification Notice:</strong> The raw material intake guidelines outlined below represent proposed industry best practices for agricultural dehydration. Actual operating procedures and facility-specific intake parameters are subject to commercial confirmation.
          </p>
        </div>

        {/* Four Proposed Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RAW_MATERIAL_TOPICS.map((topic) => (
            <div
              key={topic.id}
              className="bg-[#F8F6F0] rounded-3xl p-6 sm:p-7 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Number & Tag Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-bold text-[#496845]">
                    {topic.number}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#ED8619] bg-[#FDF3E8] px-2.5 py-1 rounded-full border border-[#F2C8B5]/50">
                    Proposed Standard
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#2C190F] mb-2 leading-snug">
                  {topic.title}
                </h3>

                <p className="text-xs text-[#736760] leading-relaxed mb-6">
                  {topic.summary}
                </p>

                {/* Considerations List */}
                <div className="space-y-2 pt-4 border-t border-[#D9CABE]/60">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2C190F]/80 mb-2">
                    Key Assessment Points:
                  </span>
                  {topic.considerations.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4A3E38]">
                      <Check className="w-3.5 h-3.5 text-[#496845] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
