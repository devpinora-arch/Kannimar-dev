import React from 'react';
import { Leaf, Sparkles, Layers } from 'lucide-react';

/**
 * OurStory Component
 * Two-column desktop / stacked mobile layout introducing KANNIMAR Agro Processing,
 * its agricultural ingredient focus, powders, spices, and commercial supply.
 *
 * Strict constraint: Does not claim ownership of proprietary farms, factories, or equipment.
 */
export const OurStory: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Primary Image Container */}
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#D9CABE] bg-stone-200 aspect-4/3 sm:aspect-5/4 lg:aspect-4/5 relative">
                <img
                  src="https://images.unsplash.com/photo-1592417817098-8f3d6ef23a63?auto=format&fit=crop&w=1000&q=80"
                  alt="Inspection of fresh agricultural botanicals and produce"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#D9CABE] text-[#2C190F]">
                  <p className="font-serif text-sm font-bold">Agricultural Ingredient Sourcing</p>
                  <p className="text-xs text-[#736760]">Curated selection of botanical and horticultural crops</p>
                </div>
              </div>

              {/* Decorative Accent Badge */}
              <div className="hidden sm:flex absolute -top-5 -right-5 w-20 h-20 rounded-full bg-[#496845] text-white items-center justify-center p-3 text-center shadow-md border-4 border-[#F8F6F0]">
                <span className="text-[11px] font-bold leading-tight uppercase tracking-wider">
                  Pure Agro
                </span>
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
              Our Background & Purpose
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-6">
              Bridging Agricultural Harvesters and Food Innovations
            </h2>

            <div className="space-y-4 text-base text-[#4A3E38] leading-relaxed mb-8">
              <p>
                <strong className="font-semibold text-[#2C190F]">KANNIMAR Agro Processing</strong> operates with a clear objective: to bring high-quality agricultural raw materials and modern dehydration methods together into reliable ingredients for the food industry.
              </p>
              <p>
                Our core product portfolio centers on three essential pillars: versatile <span className="text-[#2C190F] font-medium">vegetable powders</span> (such as tomato, onion, and moringa), aromatic <span className="text-[#2C190F] font-medium">fruit powders</span> (including mango, beetroot, and citrus), and hand-selected <span className="text-[#2C190F] font-medium">heritage spices</span>.
              </p>
              <p>
                We collaborate closely with agricultural suppliers, trade aggregators, and food processors to fulfill recurring commercial inquiries, offering clean, dependable botanical ingredients tailored to manufacturer formulations.
              </p>
            </div>

            {/* Core Competencies Quick Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#D9CABE]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#2C190F]">Crop Integrity</h3>
                  <p className="text-xs text-[#736760]">Selected produce dried under controlled conditions</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#2C190F]">Clean Powdering</h3>
                  <p className="text-xs text-[#736760]">Free-flowing powders with natural aromas</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF6ED] text-[#2C190F] flex items-center justify-center shrink-0 mt-0.5">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#2C190F]">B2B Fulfillment</h3>
                  <p className="text-xs text-[#736760]">Wholesale inquiries, trial lots, and packaging</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
