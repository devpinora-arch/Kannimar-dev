import React from 'react';
import { CheckCircle2, Shield, Sparkles, Package, MessageSquare } from 'lucide-react';

/**
 * QualityCommitment Component
 * Two-column desktop / stacked mobile layout explaining the foundational principles of
 * ingredient quality, consistency, handling, packaging, and commercial communication.
 *
 * Strict constraint: Avoids unsupported claims regarding proprietary testing laboratories
 * or unverified international certifications.
 */
export const QualityCommitment: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#D9CABE] bg-stone-200 aspect-4/3 sm:aspect-5/4 lg:aspect-4/5 relative">
                <img
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1000&q=80"
                  alt="Visual inspection of agricultural powder and dried ingredients"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-[#D9CABE] text-[#2C190F]">
                  <p className="font-serif text-sm font-bold">Consistent Processing Principles</p>
                  <p className="text-xs text-[#736760]">Systematic observation and hygienic handling at every stage</p>
                </div>
              </div>

              {/* Decorative Accent Pill */}
              <div className="hidden sm:flex absolute -bottom-5 -right-5 px-5 py-3 rounded-2xl bg-[#496845] text-white items-center gap-2 shadow-md border-4 border-[#F8F6F0]">
                <Shield className="w-5 h-5 text-[#E0B85C]" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Quality Focus
                </span>
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
              Core Quality Ethos
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-6">
              Our Commitment to Ingredient Excellence
            </h2>

            <p className="text-base text-[#4A3E38] leading-relaxed mb-6">
              At KANNIMAR Agro Processing, quality is approached as an end-to-end discipline. We recognize that industrial food manufacturers, seasoning compounders, and commercial kitchens rely on predictable ingredient performance, moisture stability, and clean botanical integrity.
            </p>

            {/* Five Pillars of Quality Commitment */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2C190F]">Ingredient Quality</h3>
                  <p className="text-xs sm:text-sm text-[#736760] leading-relaxed">
                    Sourcing fresh horticultural produce and spices free from superficial decay, unripened fractions, and foreign contamination.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2C190F]">Product Consistency</h3>
                  <p className="text-xs sm:text-sm text-[#736760] leading-relaxed">
                    Standardizing dehydration temperatures and milling screens to promote repeatable mesh size, dissolution, and natural aroma retention.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#FAF6ED] text-[#2C190F] flex items-center justify-center shrink-0 mt-0.5">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2C190F]">Appropriate Handling</h3>
                  <p className="text-xs sm:text-sm text-[#736760] leading-relaxed">
                    Executing sanitary receiving, peeling, washing, and continuous drying to protect vulnerable botanical tissues against environmental exposure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2C190F]">Hygienic Packaging</h3>
                  <p className="text-xs sm:text-sm text-[#736760] leading-relaxed">
                    Utilizing food-contact LDPE inner liners and durable outer corrugated cartons to resist ambient moisture ingress during storage and transit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#2C190F]">Transparent Communication</h3>
                  <p className="text-xs sm:text-sm text-[#736760] leading-relaxed">
                    Providing prompt commercial responses, sample dispatch tracking, and technical datasheets upon formal business enquiry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
