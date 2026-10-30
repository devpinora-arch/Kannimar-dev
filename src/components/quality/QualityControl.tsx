import React from 'react';
import { Eye, Droplets, Grid, ShieldAlert, Package, FileCheck2, Info } from 'lucide-react';
import { QUALITY_ASSESSMENT_AREAS } from '../../data/qualityContent';

const AREA_ICONS: Record<string, React.ReactNode> = {
  'qa-appearance': <Eye className="w-5 h-5 text-[#496845]" />,
  'qa-moisture': <Droplets className="w-5 h-5 text-[#ED8619]" />,
  'qa-particle': <Grid className="w-5 h-5 text-[#496845]" />,
  'qa-micro': <ShieldAlert className="w-5 h-5 text-[#ED8619]" />,
  'qa-packaging': <Package className="w-5 h-5 text-[#496845]" />,
  'qa-docs': <FileCheck2 className="w-5 h-5 text-[#ED8619]" />,
};

/**
 * QualityControl Component
 * Presents potential industry quality assessment areas:
 * Appearance, Moisture parameters, Particle characteristics, Microbiological testing,
 * Packaging integrity, and Batch documentation.
 *
 * Strict constraint: Avoids fabricated test reports, false pass rates, or unverified lab numbers.
 */
export const QualityControl: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-y border-[#D9CABE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Analytical Benchmarks
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Quality Assessment Dimensions
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            A structured breakdown of standard industry assessment parameters used to evaluate botanical powders, flakes, and dehydrated seasonings.
          </p>
        </div>

        {/* Data-Driven Parameter Disclaimer */}
        <div className="mb-12 p-4 rounded-2xl bg-[#FAF6ED] border border-[#F3DF9F] flex items-start gap-3 max-w-4xl mx-auto text-[#736760] text-xs sm:text-sm">
          <Info className="w-5 h-5 text-[#ED8619] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#2C190F] font-semibold">Specification Information:</strong> The parameters below represent standard criteria monitored in commercial agro-processing. Batch-specific Certificates of Analysis (COA) and Technical Data Sheets (TDS) are furnished directly to verified buyers upon commercial enquiry.
          </p>
        </div>

        {/* 6 Assessment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {QUALITY_ASSESSMENT_AREAS.map((area) => (
            <div
              key={area.id}
              className="bg-[#F8F6F0] rounded-3xl p-7 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Icon & Category Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center border border-[#D9CABE]/70 shadow-xs">
                    {AREA_ICONS[area.id]}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#736760] bg-white px-2.5 py-1 rounded-full border border-[#D9CABE]/60">
                    {area.category}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-2">
                  {area.title}
                </h3>

                <p className="text-xs text-[#736760] leading-relaxed mb-6">
                  {area.description}
                </p>

                {/* Key Monitored Parameters */}
                <div className="space-y-2 pt-4 border-t border-[#D9CABE]/60">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2C190F]/80 mb-2">
                    Evaluation Focus:
                  </span>
                  {area.parameters.map((param, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4A3E38]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#496845] shrink-0 mt-1.5" />
                      <span>{param}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#D9CABE]/40 text-[11px] text-[#736760] italic">
                Parameters customizable per buyer technical specification.
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
