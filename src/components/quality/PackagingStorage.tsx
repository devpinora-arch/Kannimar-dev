import React from 'react';
import { Package, ThermometerSun, QrCode, ArrowRight } from 'lucide-react';
import { PrimaryButton } from '../common/Buttons';

/**
 * PackagingStorage Component
 * Informational section covering packaging barrier integrity, storage considerations,
 * and batch identification.
 *
 * Strict constraint: Avoids invented shelf-life claims, unconfirmed packaging weights,
 * or arbitrary temperature guarantees.
 */
export const PackagingStorage: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Containment &amp; Preservation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Packaging Protection &amp; Storage
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            Dehydrated agricultural powders are inherently sensitive to ambient moisture and light. Proper packaging preserves natural flowability and aroma.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Packaging Protection Card */}
          <div className="bg-white rounded-3xl p-8 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center mb-6">
                <Package className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#496845] block mb-2">
                Barrier Protection
              </span>

              <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-4">
                Moisture-Barrier Packaging
              </h3>

              <p className="text-sm text-[#4A3E38] leading-relaxed mb-4">
                Finished powders are typically enclosed within food-grade poly inner liners that act as a barrier against atmospheric moisture absorption. Outer containment utilizes heavy-duty corrugated cartons or reinforced paper sacks designed for commercial handling.
              </p>
            </div>

            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#736760]">
              Custom commercial packing formats configured to buyer logistics requirements.
            </div>
          </div>

          {/* Storage Guidance Card */}
          <div className="bg-white rounded-3xl p-8 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center mb-6">
                <ThermometerSun className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ED8619] block mb-2">
                Environmental Care
              </span>

              <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-4">
                Recommended Storage
              </h3>

              <p className="text-sm text-[#4A3E38] leading-relaxed mb-4">
                To maximize sensory and chemical stability, store dehydrated products in a clean, cool, and well-ventilated dry warehouse away from direct sunlight, open heat sources, and strong external odors. Packages should remain tightly sealed when not in active use.
              </p>
            </div>

            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#736760]">
              Product-specific temperature and humidity guidelines provided with each order.
            </div>
          </div>

          {/* Batch Tracking Card */}
          <div className="bg-white rounded-3xl p-8 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FAF6ED] text-[#2C190F] flex items-center justify-center mb-6">
                <QrCode className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2C190F] block mb-2">
                Traceability
              </span>

              <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-4">
                Batch Identification
              </h3>

              <p className="text-sm text-[#4A3E38] leading-relaxed mb-4">
                Commercial shipping cartons are labelled with traceable batch codes, production date references, net weight indicators, and botanical descriptions. This enables systematic inventory rotation (FIFO) and traceability across commercial delivery chains.
              </p>
            </div>

            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#736760]">
              Standardized labelling conforms to institutional receiving practices.
            </div>
          </div>
        </div>

        {/* Packaging Enquiry Action Box */}
        <div className="bg-[#FAF6ED] rounded-3xl p-8 sm:p-10 border border-[#D9CABE] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center sm:text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2C190F] mb-2">
              Have Specific Packaging or Bagging Requirements?
            </h4>
            <p className="text-sm text-[#736760] leading-relaxed">
              We discuss custom pack weights, palletization specifications, and private labeling arrangements for qualified commercial orders.
            </p>
          </div>

          <PrimaryButton to="/contact" className="shrink-0 group">
            <span>Enquire About Packaging</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
};
