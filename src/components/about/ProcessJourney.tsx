import React from 'react';
import {
  Sprout,
  Droplets,
  Wind,
  ShieldCheck,
  Package,
  Truck,
  Info,
} from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Raw Material Selection',
    description: 'Procurement of farm-fresh botanicals, vegetables, fruits, and spices at optimal ripeness.',
    icon: <Sprout className="w-5 h-5" />,
    tag: 'Agricultural Intake',
  },
  {
    number: '02',
    title: 'Cleaning and Preparation',
    description: 'Thorough sorting, washing, peeling, and slicing to eliminate foreign debris and prepare uniform cuts.',
    icon: <Droplets className="w-5 h-5" />,
    tag: 'Sanitary Prep',
  },
  {
    number: '03',
    title: 'Processing & Dehydration',
    description: 'Controlled low-temperature hot air drying or specialized spray drying to stabilize moisture.',
    icon: <Wind className="w-5 h-5" />,
    tag: 'Thermal Dehydration',
  },
  {
    number: '04',
    title: 'Quality Checks',
    description: 'Physical screening, mesh sieving, and batch moisture verification to maintain target standards.',
    icon: <ShieldCheck className="w-5 h-5" />,
    tag: 'Lot Assessment',
  },
  {
    number: '05',
    title: 'Hygienic Packaging',
    description: 'Transfer into food-grade moisture-barrier liners and heavy-duty cartons to protect volatile aromas.',
    icon: <Package className="w-5 h-5" />,
    tag: 'Barrier Containment',
  },
  {
    number: '06',
    title: 'Supply and Enquiry',
    description: 'Scheduled dispatch for commercial orders, contract manufacturing, or R&D sample evaluations.',
    icon: <Truck className="w-5 h-5" />,
    tag: 'Commercial Logistics',
  },
];

/**
 * ProcessJourney Component
 * Shows a 6-step illustrative industry process with horizontal flow on desktop
 * and vertical timeline on mobile.
 *
 * Strict constraint: Noted explicitly as an illustrative industry framework
 * pending formal verification of KANNIMAR's internal facility setup.
 */
export const ProcessJourney: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Workflow Overview
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            The Farm-to-Ingredient Journey
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            An illustrative overview of the step-by-step agricultural dehydration cycle that transforms perishable crops into stable culinary ingredients.
          </p>
        </div>

        {/* Process Disclaimer Notice */}
        <div className="mb-12 p-4 rounded-2xl bg-[#FCF8EC] border border-[#F3DF9F] flex items-start gap-3 max-w-4xl mx-auto text-[#736760] text-xs sm:text-sm">
          <Info className="w-5 h-5 text-[#ED8619] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#2C190F] font-semibold">Note on Process Flow:</strong> The stages depicted represent standard best-practice agricultural dehydration methodology across the industry. Specific in-house equipment, proprietary drying schedules, and operational parameters are subject to business confirmation.
          </p>
        </div>

        {/* Desktop & Tablet Layout: Responsive Grid with Connected Journey Feel */}
        <div className="hidden lg:grid grid-cols-6 gap-4 relative">
          {/* Subtle Horizontal Connector Bar Behind Icons */}
          <div className="absolute top-12 left-8 right-8 h-0.5 bg-[#D9CABE] -z-0" />

          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="relative z-10 flex flex-col bg-white rounded-2xl p-5 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Step Number & Icon Circle */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-full bg-[#EBF2EC] text-[#496845] border-2 border-white flex items-center justify-center font-bold shadow-xs">
                  {step.icon}
                </div>
                <span className="font-serif text-xl font-bold text-[#ED8619]">
                  {step.number}
                </span>
              </div>

              {/* Tag */}
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#496845] mb-1">
                {step.tag}
              </span>

              {/* Step Title */}
              <h3 className="font-serif text-base font-bold text-[#2C190F] mb-2 leading-snug">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs text-[#736760] leading-relaxed mt-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet Layout (2 rows of 3) */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 md:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center font-bold">
                    {step.icon}
                  </div>
                  <span className="font-serif text-xl font-bold text-[#ED8619]">
                    {step.number}
                  </span>
                </div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#496845] block mb-1">
                  {step.tag}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2C190F] mb-2">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs text-[#736760] leading-relaxed mt-3 pt-3 border-t border-[#F2ECE3]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Layout: Vertical Timeline with Connecting Line */}
        <div className="sm:hidden relative pl-6 space-y-6 before:content-[''] before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#D9CABE]">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative bg-white rounded-2xl p-5 border border-[#D9CABE] shadow-xs">
              {/* Dot on line */}
              <div className="absolute -left-[30px] top-6 w-3 h-3 rounded-full bg-[#ED8619] border-2 border-white ring-2 ring-[#ED8619]/40" />

              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#496845]">
                  Step {step.number} — {step.tag}
                </span>
                <div className="w-8 h-8 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center">
                  {step.icon}
                </div>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#2C190F] mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-[#736760] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
