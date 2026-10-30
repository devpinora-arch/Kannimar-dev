import React from 'react';
import {
  Inbox,
  Droplet,
  Wind,
  Layers,
  PackageCheck,
  AlertTriangle,
} from 'lucide-react';
import { PROCESSING_HYGIENE_STEPS } from '../../data/qualityContent';

const STEP_ICONS: Record<string, React.ReactNode> = {
  '01': <Inbox className="w-5 h-5" />,
  '02': <Droplet className="w-5 h-5" />,
  '03': <Wind className="w-5 h-5" />,
  '04': <Layers className="w-5 h-5" />,
  '05': <PackageCheck className="w-5 h-5" />,
};

/**
 * ProcessingHygiene Component
 * Illustrative 5-step food-processing timeline:
 * 1. Material Receiving, 2. Cleaning & Preparation, 3. Processing or Drying,
 * 4. Handling & Milling, 5. Protective Packaging.
 *
 * Strict constraint: Does not claim all products use identical thermal schedules or drying technologies.
 */
export const ProcessingHygiene: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Manufacturing Workflow Overview
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Illustrative Food-Processing Journey
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            From raw intake to food-grade containerization, dehydration relies on carefully calibrated hygiene and environmental barriers.
          </p>
        </div>

        {/* Processing Scope Disclaimer */}
        <div className="mb-12 p-4 rounded-2xl bg-[#FCF8EC] border border-[#F3DF9F] flex items-start gap-3 max-w-4xl mx-auto text-[#736760] text-xs sm:text-sm">
          <AlertTriangle className="w-5 h-5 text-[#ED8619] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#2C190F] font-semibold">Important Manufacturing Notice:</strong> The processing sequence outlined below serves as an illustrative framework of agro-processing practices. Process parameters (e.g. continuous conveyor dehydration, low-temperature drying, or micro-milling) vary by specific botanical crop and product line. Not all products undergo identical processing sequences.
          </p>
        </div>

        {/* Desktop Layout: 5 Connected Cards */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          <div className="absolute top-12 left-8 right-8 h-0.5 bg-[#D9CABE] -z-0" />

          {PROCESSING_HYGIENE_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="relative z-10 flex flex-col bg-white rounded-2xl p-5 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-full bg-[#EBF2EC] text-[#496845] border-2 border-white flex items-center justify-center font-bold shadow-xs">
                  {STEP_ICONS[step.stepNumber]}
                </div>
                <span className="font-serif text-xl font-bold text-[#ED8619]">
                  {step.stepNumber}
                </span>
              </div>

              <span className="text-[10px] uppercase font-bold tracking-wider text-[#496845] mb-1">
                {step.tag}
              </span>

              <h3 className="font-serif text-base font-bold text-[#2C190F] mb-2 leading-snug">
                {step.title}
              </h3>

              <p className="text-xs text-[#736760] leading-relaxed mb-3">
                {step.summary}
              </p>

              <p className="text-[11px] text-[#4A3E38] leading-normal pt-2 border-t border-[#F2ECE3] mt-auto">
                {step.details}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet Layout (2 + 3 grid) */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 md:grid-cols-3 gap-6">
          {PROCESSING_HYGIENE_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-white rounded-2xl p-6 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center font-bold">
                    {STEP_ICONS[step.stepNumber]}
                  </div>
                  <span className="font-serif text-xl font-bold text-[#ED8619]">
                    {step.stepNumber}
                  </span>
                </div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#496845] block mb-1">
                  {step.tag}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2C190F] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-[#736760] leading-relaxed mb-3">
                  {step.summary}
                </p>
              </div>
              <p className="text-xs text-[#4A3E38] leading-relaxed pt-3 border-t border-[#F2ECE3]">
                {step.details}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Layout: Vertical Timeline */}
        <div className="sm:hidden relative pl-6 space-y-6 before:content-[''] before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#D9CABE]">
          {PROCESSING_HYGIENE_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="relative bg-white rounded-2xl p-5 border border-[#D9CABE] shadow-xs"
            >
              <div className="absolute -left-[30px] top-6 w-3 h-3 rounded-full bg-[#ED8619] border-2 border-white ring-2 ring-[#ED8619]/40" />

              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#496845]">
                  Step {step.stepNumber} — {step.tag}
                </span>
                <div className="w-8 h-8 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center">
                  {STEP_ICONS[step.stepNumber]}
                </div>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#2C190F] mb-1">
                {step.title}
              </h3>
              <p className="text-xs text-[#736760] leading-relaxed mb-3">
                {step.summary}
              </p>
              <p className="text-xs text-[#4A3E38] leading-relaxed pt-2 border-t border-[#F2ECE3]">
                {step.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
